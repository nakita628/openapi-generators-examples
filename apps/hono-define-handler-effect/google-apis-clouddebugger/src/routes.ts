import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AliasContextSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.Literals(['ANY', 'FIXED', 'MOVABLE', 'OTHER']).annotate({
      description: 'The alias kind.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The alias name.' })),
}).annotate({ description: 'An alias to a repo revision.' })

export type AliasContext = Schema.Schema.Type<typeof AliasContextSchema>

export const FormatMessageSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Format template for the message. The `format` uses placeholders `$0`, `$1`, etc. to reference parameters. `$$` can be used to denote the `$` character. Examples: * `Failed to load '$0' which helps debug $1 the first time it is loaded. Again, $0 is very important.` * `Please pay $$10 to use $0 instead of $1.`",
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional parameters to be embedded into the message.',
    }),
  ),
}).annotate({ description: 'Represents a message with parameters.' })

export type FormatMessage = Schema.Schema.Type<typeof FormatMessageSchema>

export const StatusMessageSchema = Schema.Struct({
  description: Schema.optionalKey(
    FormatMessageSchema.annotate({ description: 'Status message text.' }),
  ),
  isError: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Distinguishes errors from informational messages.' }),
  ),
  refersTo: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'BREAKPOINT_SOURCE_LOCATION',
      'BREAKPOINT_CONDITION',
      'BREAKPOINT_EXPRESSION',
      'BREAKPOINT_AGE',
      'BREAKPOINT_CANARY_FAILED',
      'VARIABLE_NAME',
      'VARIABLE_VALUE',
    ]).annotate({ description: 'Reference to which the message applies.' }),
  ),
}).annotate({
  description:
    'Represents a contextual status message. The message can indicate an error or informational status, and refer to specific parts of the containing object. For example, the `Breakpoint.status` field can indicate an error referring to the `BREAKPOINT_SOURCE_LOCATION` with the message `Location not found`.',
})

export type StatusMessage = Schema.Schema.Type<typeof StatusMessageSchema>

type VariableType = {
  members?: readonly VariableType[]
  name?: string
  status?: Schema.Schema.Type<typeof StatusMessageSchema>
  type?: string
  value?: string
  varTableIndex?: number
}

export const VariableSchema: Schema.Codec<VariableType, unknown> = Schema.Struct({
  members: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => VariableSchema)).annotate({
      description: 'Members contained or pointed to by the variable.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the variable, if any.' }),
  ),
  status: Schema.optionalKey(
    StatusMessageSchema.annotate({
      description:
        'Status associated with the variable. This field will usually stay unset. A status of a single variable only applies to that variable or expression. The rest of breakpoint data still remains valid. Variables might be reported in error state even when breakpoint is not in final state. The message may refer to variable name with `refers_to` set to `VARIABLE_NAME`. Alternatively `refers_to` will be set to `VARIABLE_VALUE`. In either case variable value and members will be unset. Example of error message applied to name: `Invalid expression syntax`. Example of information message applied to value: `Not captured`. Examples of error message applied to value: * `Malformed string`, * `Field f not found in class C` * `Null pointer dereference`',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Variable type (e.g. `MyClass`). If the variable is split with `var_table_index`, `type` goes next to `value`. The interpretation of a type is agent specific. It is recommended to include the dynamic type rather than a static type of an object.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Simple value of the variable.' }),
  ),
  varTableIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Reference to a variable in the shared variable table. More than one variable can reference the same variable in the table. The `var_table_index` field is an index into `variable_table` in Breakpoint.',
    }),
  ),
}).annotate({
  description:
    'Represents a variable or an argument possibly of a compound object type. Note how the following variables are represented: 1) A simple variable: int x = 5 { name: "x", value: "5", type: "int" } // Captured variable 2) A compound object: struct T { int m1; int m2; }; T x = { 3, 7 }; { // Captured variable name: "x", type: "T", members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } 3) A pointer where the pointee was captured: T x = { 3, 7 }; T* p = &x; { // Captured variable name: "p", type: "T*", value: "0x00500500", members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } 4) A pointer where the pointee was not captured: T* p = new T; { // Captured variable name: "p", type: "T*", value: "0x00400400" status { is_error: true, description { format: "unavailable" } } } The status should describe the reason for the missing value, such as ``, ``, ``. Note that a null pointer should not have members. 5) An unnamed value: int* p = new int(7); { // Captured variable name: "p", value: "0x00500500", type: "int*", members { value: "7", type: "int" } } 6) An unnamed pointer where the pointee was not captured: int* p = new int(7); int** pp = &p; { // Captured variable name: "pp", value: "0x00500500", type: "int**", members { value: "0x00400400", type: "int*" status { is_error: true, description: { format: "unavailable" } } } } } To optimize computation, memory and network traffic, variables that repeat in the output multiple times can be stored once in a shared variable table and be referenced using the `var_table_index` field. The variables stored in the shared table are nameless and are essentially a partition of the complete variable. To reconstruct the complete variable, merge the referencing variable with the referenced variable. When using the shared variable table, the following variables: T x = { 3, 7 }; T* p = &x; T& r = x; { name: "x", var_table_index: 3, type: "T" } // Captured variables { name: "p", value "0x00500500", type="T*", var_table_index: 3 } { name: "r", type="T&", var_table_index: 3 } { // Shared variable table entry #3: members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } Note that the pointer address is stored with the referencing variable and not with the referenced variable. This allows the referenced variable to be shared between pointers and references. The type field is optional. The debugger agent may or may not support it.',
})

export type Variable = Schema.Schema.Type<typeof VariableSchema>

export const SourceLocationSchema = Schema.Struct({
  column: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Column within a line. The first column in a line as the value `1`. Agents that do not support setting breakpoints on specific columns ignore this field.',
    }),
  ),
  line: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Line inside the file. The first line in the file has the value `1`.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to the source file within the source context of the target binary.',
    }),
  ),
}).annotate({ description: 'Represents a location in the source code.' })

export type SourceLocation = Schema.Schema.Type<typeof SourceLocationSchema>

export const StackFrameSchema = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.Array(VariableSchema).annotate({
      description:
        'Set of arguments passed to this function. Note that this might not be populated for all stack frames.',
    }),
  ),
  function: Schema.optionalKey(
    Schema.String.annotate({ description: 'Demangled function name at the call site.' }),
  ),
  locals: Schema.optionalKey(
    Schema.Array(VariableSchema).annotate({
      description:
        'Set of local variables at the stack frame location. Note that this might not be populated for all stack frames.',
    }),
  ),
  location: Schema.optionalKey(
    SourceLocationSchema.annotate({ description: 'Source location of the call site.' }),
  ),
}).annotate({ description: 'Represents a stack frame context.' })

export type StackFrame = Schema.Schema.Type<typeof StackFrameSchema>

export const BreakpointSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['CAPTURE', 'LOG']).annotate({
      description:
        'Action that the agent should perform when the code at the breakpoint location is hit.',
    }),
  ),
  canaryExpireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
    }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time this breakpoint was created by the server in seconds resolution.',
    }),
  ),
  evaluatedExpressions: Schema.optionalKey(
    Schema.Array(VariableSchema).annotate({
      description:
        'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
    }),
  ),
  expressions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
    }),
  ),
  finalTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time this breakpoint was finalized as seen by the server in seconds resolution.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Breakpoint identifier, unique in the scope of the debuggee.',
    }),
  ),
  isFinalState: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
    }),
  ),
  location: Schema.optionalKey(
    SourceLocationSchema.annotate({ description: 'Breakpoint source location.' }),
  ),
  logLevel: Schema.optionalKey(
    Schema.Literals(['INFO', 'WARNING', 'ERROR']).annotate({
      description: 'Indicates the severity of the log. Only relevant when action is `LOG`.',
    }),
  ),
  logMessageFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
    }),
  ),
  stackFrames: Schema.optionalKey(
    Schema.Array(StackFrameSchema).annotate({
      description:
        'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'STATE_CANARY_PENDING_AGENTS',
      'STATE_CANARY_ACTIVE',
      'STATE_ROLLING_TO_ALL',
      'STATE_IS_FINAL',
    ]).annotate({ description: 'The current state of the breakpoint.' }),
  ),
  status: Schema.optionalKey(
    StatusMessageSchema.annotate({
      description:
        'Breakpoint status. The status includes an error flag and a human readable message. This field is usually unset. The message can be either informational or an error message. Regardless, clients should always display the text message back to the user. Error status indicates complete failure of the breakpoint. Example (non-final state): `Still loading symbols...` Examples (final state): * `Invalid line number` referring to location * `Field f not found in class C` referring to condition',
    }),
  ),
  userEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'E-mail address of the user that created this breakpoint',
    }),
  ),
  variableTable: Schema.optionalKey(
    Schema.Array(VariableSchema).annotate({
      description:
        'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
    }),
  ),
}).annotate({
  description:
    '------------------------------------------------------------------------------ ## Breakpoint (the resource) Represents the breakpoint specification, status and results.',
})

export type Breakpoint = Schema.Schema.Type<typeof BreakpointSchema>

export const ProjectRepoIdSchema = Schema.Struct({
  projectId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the project.' })),
  repoName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the repo. Leave empty for the default repo.',
    }),
  ),
}).annotate({
  description:
    'Selects a repo using a Google Cloud Platform project ID (e.g. winged-cargo-31) and a repo name within that project.',
})

export type ProjectRepoId = Schema.Schema.Type<typeof ProjectRepoIdSchema>

export const RepoIdSchema = Schema.Struct({
  projectRepoId: Schema.optionalKey(
    ProjectRepoIdSchema.annotate({ description: 'A combination of a project ID and a repo name.' }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({ description: 'A server-assigned, globally unique identifier.' }),
  ),
}).annotate({ description: 'A unique identifier for a cloud repo.' })

export type RepoId = Schema.Schema.Type<typeof RepoIdSchema>

export const CloudRepoSourceContextSchema = Schema.Struct({
  aliasContext: Schema.optionalKey(
    AliasContextSchema.annotate({ description: 'An alias, which may be a branch or tag.' }),
  ),
  aliasName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of an alias (branch, tag, etc.).' }),
  ),
  repoId: Schema.optionalKey(RepoIdSchema.annotate({ description: 'The ID of the repo.' })),
  revisionId: Schema.optionalKey(Schema.String.annotate({ description: 'A revision ID.' })),
}).annotate({
  description:
    'A CloudRepoSourceContext denotes a particular revision in a cloud repo (a repo hosted by the Google Cloud Platform).',
})

export type CloudRepoSourceContext = Schema.Schema.Type<typeof CloudRepoSourceContextSchema>

export const CloudWorkspaceIdSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique name of the workspace within the repo. This is the name chosen by the client in the Source API's CreateWorkspace method.",
    }),
  ),
  repoId: Schema.optionalKey(
    RepoIdSchema.annotate({ description: 'The ID of the repo containing the workspace.' }),
  ),
}).annotate({
  description:
    'A CloudWorkspaceId is a unique identifier for a cloud workspace. A cloud workspace is a place associated with a repo where modified files can be stored before they are committed.',
})

export type CloudWorkspaceId = Schema.Schema.Type<typeof CloudWorkspaceIdSchema>

export const CloudWorkspaceSourceContextSchema = Schema.Struct({
  snapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the snapshot. An empty snapshot_id refers to the most recent snapshot.',
    }),
  ),
  workspaceId: Schema.optionalKey(
    CloudWorkspaceIdSchema.annotate({ description: 'The ID of the workspace.' }),
  ),
}).annotate({
  description: 'A CloudWorkspaceSourceContext denotes a workspace at a particular snapshot.',
})

export type CloudWorkspaceSourceContext = Schema.Schema.Type<
  typeof CloudWorkspaceSourceContextSchema
>

export const GerritSourceContextSchema = Schema.Struct({
  aliasContext: Schema.optionalKey(
    AliasContextSchema.annotate({ description: 'An alias, which may be a branch or tag.' }),
  ),
  aliasName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of an alias (branch, tag, etc.).' }),
  ),
  gerritProject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is hostURI/project.',
    }),
  ),
  hostUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of a running Gerrit instance.' }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A revision (commit) ID.' }),
  ),
}).annotate({ description: 'A SourceContext referring to a Gerrit project.' })

export type GerritSourceContext = Schema.Schema.Type<typeof GerritSourceContextSchema>

export const GitSourceContextSchema = Schema.Struct({
  revisionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Git commit hash. required.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Git repository URL.' })),
}).annotate({
  description:
    'A GitSourceContext denotes a particular revision in a third party Git repository (e.g. GitHub).',
})

export type GitSourceContext = Schema.Schema.Type<typeof GitSourceContextSchema>

export const SourceContextSchema = Schema.Struct({
  cloudRepo: Schema.optionalKey(
    CloudRepoSourceContextSchema.annotate({
      description: 'A SourceContext referring to a revision in a cloud repo.',
    }),
  ),
  cloudWorkspace: Schema.optionalKey(
    CloudWorkspaceSourceContextSchema.annotate({
      description: 'A SourceContext referring to a snapshot in a cloud workspace.',
    }),
  ),
  gerrit: Schema.optionalKey(
    GerritSourceContextSchema.annotate({
      description: 'A SourceContext referring to a Gerrit project.',
    }),
  ),
  git: Schema.optionalKey(
    GitSourceContextSchema.annotate({
      description: 'A SourceContext referring to any third party Git repo (e.g. GitHub).',
    }),
  ),
}).annotate({
  description:
    'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
})

export type SourceContext = Schema.Schema.Type<typeof SourceContextSchema>

export const ExtendedSourceContextSchema = Schema.Struct({
  context: Schema.optionalKey(SourceContextSchema.annotate({ description: 'Any source context.' })),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels with user defined metadata.',
    }),
  ),
}).annotate({
  description:
    'An ExtendedSourceContext is a SourceContext combined with additional details describing the context.',
})

export type ExtendedSourceContext = Schema.Schema.Type<typeof ExtendedSourceContextSchema>

export const DebuggeeSchema = Schema.Struct({
  agentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Version ID of the agent. Schema: `domain/language-platform/vmajor.minor` (for example `google.com/java-gcp/v1.1`).',
    }),
  ),
  canaryMode: Schema.optionalKey(
    Schema.Literals([
      'CANARY_MODE_UNSPECIFIED',
      'CANARY_MODE_ALWAYS_ENABLED',
      'CANARY_MODE_ALWAYS_DISABLED',
      'CANARY_MODE_DEFAULT_ENABLED',
      'CANARY_MODE_DEFAULT_DISABLED',
    ]).annotate({ description: 'Used when setting breakpoint canary for this debuggee.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human readable description of the debuggee. Including a human-readable project name, environment name and version information is recommended.',
    }),
  ),
  extSourceContexts: Schema.optionalKey(
    Schema.Array(ExtendedSourceContextSchema).annotate({
      description:
        'References to the locations and revisions of the source code used in the deployed application.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the debuggee generated by the controller service.',
    }),
  ),
  isDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to `true`, indicates that the agent should disable itself and detach from the debuggee.',
    }),
  ),
  isInactive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to `true`, indicates that Controller service does not detect any activity from the debuggee agents and the application is possibly stopped.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A set of custom debuggee properties, populated by the agent, to be displayed to the user.',
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Project the debuggee is associated with. Use project number or id when registering a Google Cloud Platform project.',
    }),
  ),
  sourceContexts: Schema.optionalKey(
    Schema.Array(SourceContextSchema).annotate({
      description:
        'References to the locations and revisions of the source code used in the deployed application.',
    }),
  ),
  status: Schema.optionalKey(
    StatusMessageSchema.annotate({
      description:
        'Human readable message to be displayed to the user about this debuggee. Absence of this field indicates no status. The message can be either informational or an error status.',
    }),
  ),
  uniquifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquifier to further distinguish the application. It is possible that different applications might have identical values in the debuggee message, thus, incorrectly identified as a single application by the Controller service. This field adds salt to further distinguish the application. Agents should consider seeding this field with value that identifies the code, binary, configuration and environment.',
    }),
  ),
}).annotate({
  description:
    'Represents the debugged application. The application may include one or more replicated processes executing the same code. Each of these processes is attached with a debugger agent, carrying out the debugging commands. Agents attached to the same debuggee identify themselves as such by using exactly the same Debuggee message value when registering.',
})

export type Debuggee = Schema.Schema.Type<typeof DebuggeeSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GetBreakpointResponseSchema = Schema.Struct({
  breakpoint: Schema.optionalKey(
    BreakpointSchema.annotate({
      description:
        'Complete breakpoint state. The fields `id` and `location` are guaranteed to be set.',
    }),
  ),
}).annotate({ description: 'Response for getting breakpoint information.' })

export type GetBreakpointResponse = Schema.Schema.Type<typeof GetBreakpointResponseSchema>

export const ListActiveBreakpointsResponseSchema = Schema.Struct({
  breakpoints: Schema.optionalKey(
    Schema.Array(BreakpointSchema).annotate({
      description:
        'List of all active breakpoints. The fields `id` and `location` are guaranteed to be set on each breakpoint.',
    }),
  ),
  nextWaitToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be used in the next method call to block until the list of breakpoints changes.',
    }),
  ),
  waitExpired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to `true`, indicates that there is no change to the list of active breakpoints and the server-selected timeout has expired. The `breakpoints` field would be empty and should be ignored.',
    }),
  ),
}).annotate({ description: 'Response for listing active breakpoints.' })

export type ListActiveBreakpointsResponse = Schema.Schema.Type<
  typeof ListActiveBreakpointsResponseSchema
>

export const ListBreakpointsResponseSchema = Schema.Struct({
  breakpoints: Schema.optionalKey(
    Schema.Array(BreakpointSchema).annotate({
      description:
        'List of breakpoints matching the request. The fields `id` and `location` are guaranteed to be set on each breakpoint. The fields: `stack_frames`, `evaluated_expressions` and `variable_table` are cleared on each breakpoint regardless of its status.',
    }),
  ),
  nextWaitToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A wait token that can be used in the next call to `list` (REST) or `ListBreakpoints` (RPC) to block until the list of breakpoints has changes.',
    }),
  ),
}).annotate({ description: 'Response for listing breakpoints.' })

export type ListBreakpointsResponse = Schema.Schema.Type<typeof ListBreakpointsResponseSchema>

export const ListDebuggeesResponseSchema = Schema.Struct({
  debuggees: Schema.optionalKey(
    Schema.Array(DebuggeeSchema).annotate({
      description:
        'List of debuggees accessible to the calling user. The fields `debuggee.id` and `description` are guaranteed to be set. The `description` field is a human readable field provided by agents and can be displayed to users.',
    }),
  ),
}).annotate({ description: 'Response for listing debuggees.' })

export type ListDebuggeesResponse = Schema.Schema.Type<typeof ListDebuggeesResponseSchema>

export const RegisterDebuggeeRequestSchema = Schema.Struct({
  debuggee: Schema.optionalKey(
    DebuggeeSchema.annotate({
      description:
        'Required. Debuggee information to register. The fields `project`, `uniquifier`, `description` and `agent_version` of the debuggee must be set.',
    }),
  ),
}).annotate({ description: 'Request to register a debuggee.' })

export type RegisterDebuggeeRequest = Schema.Schema.Type<typeof RegisterDebuggeeRequestSchema>

export const RegisterDebuggeeResponseSchema = Schema.Struct({
  agentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID generated for the agent. Each RegisterDebuggee request will generate a new agent ID.',
    }),
  ),
  debuggee: Schema.optionalKey(
    DebuggeeSchema.annotate({
      description:
        'Debuggee resource. The field `id` is guaranteed to be set (in addition to the echoed fields). If the field `is_disabled` is set to `true`, the agent should disable itself by removing all breakpoints and detaching from the application. It should however continue to poll `RegisterDebuggee` until reenabled.',
    }),
  ),
}).annotate({ description: 'Response for registering a debuggee.' })

export type RegisterDebuggeeResponse = Schema.Schema.Type<typeof RegisterDebuggeeResponseSchema>

export const SetBreakpointResponseSchema = Schema.Struct({
  breakpoint: Schema.optionalKey(
    BreakpointSchema.annotate({
      description:
        'Breakpoint resource. The field `id` is guaranteed to be set (in addition to the echoed fields).',
    }),
  ),
}).annotate({ description: 'Response for setting a breakpoint.' })

export type SetBreakpointResponse = Schema.Schema.Type<typeof SetBreakpointResponseSchema>

export const UpdateActiveBreakpointRequestSchema = Schema.Struct({
  breakpoint: Schema.optionalKey(
    BreakpointSchema.annotate({
      description:
        'Required. Updated breakpoint information. The field `id` must be set. The agent must echo all Breakpoint specification fields in the update.',
    }),
  ),
}).annotate({ description: 'Request to update an active breakpoint.' })

export type UpdateActiveBreakpointRequest = Schema.Schema.Type<
  typeof UpdateActiveBreakpointRequestSchema
>

export const UpdateActiveBreakpointResponseSchema = Schema.Struct({}).annotate({
  description:
    'Response for updating an active breakpoint. The message is defined to allow future extensions.',
})

export type UpdateActiveBreakpointResponse = Schema.Schema.Type<
  typeof UpdateActiveBreakpointResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud_debugger': 'Use Stackdriver Debugger',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud_debugger': 'Use Stackdriver Debugger',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV2ControllerDebuggeesRegisterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegisterDebuggeeRequestSchema),
  response: Schema.toStandardSchemaV1(RegisterDebuggeeResponseSchema),
})

export const getV2ControllerDebuggeesDebuggeeIdBreakpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ debuggeeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      agentId: Schema.optionalKey(Schema.String),
      successOnTimeout: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      waitToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListActiveBreakpointsResponseSchema),
})

export const putV2ControllerDebuggeesDebuggeeIdBreakpointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ debuggeeId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateActiveBreakpointRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateActiveBreakpointResponseSchema),
})

export const getV2DebuggerDebuggeesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientVersion: Schema.optionalKey(Schema.String),
      includeInactive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      project: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDebuggeesResponseSchema),
})

export const getV2DebuggerDebuggeesDebuggeeIdBreakpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ debuggeeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'action.value': Schema.optionalKey(Schema.Literals(['CAPTURE', 'LOG'])),
      clientVersion: Schema.optionalKey(Schema.String),
      includeAllUsers: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeInactive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      stripResults: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      waitToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBreakpointsResponseSchema),
})

export const postV2DebuggerDebuggeesDebuggeeIdBreakpointsSetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ debuggeeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      canaryOption: Schema.optionalKey(
        Schema.Literals([
          'CANARY_OPTION_UNSPECIFIED',
          'CANARY_OPTION_TRY_ENABLE',
          'CANARY_OPTION_TRY_DISABLE',
        ]),
      ),
      clientVersion: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BreakpointSchema),
  response: Schema.toStandardSchemaV1(SetBreakpointResponseSchema),
})

export const getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ debuggeeId: Schema.String, breakpointId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientVersion: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBreakpointResponseSchema),
})

export const deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ debuggeeId: Schema.String, breakpointId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientVersion: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})
