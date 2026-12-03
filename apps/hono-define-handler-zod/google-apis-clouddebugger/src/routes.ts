import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AliasContextSchema = z
  .object({
    kind: z
      .enum(['ANY', 'FIXED', 'MOVABLE', 'OTHER'])
      .meta({ description: 'The alias kind.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The alias name.' }).exactOptional(),
  })
  .meta({ description: 'An alias to a repo revision.' })

export type AliasContext = z.infer<typeof AliasContextSchema>

export const FormatMessageSchema = z
  .object({
    format: z
      .string()
      .meta({
        description:
          "Format template for the message. The `format` uses placeholders `$0`, `$1`, etc. to reference parameters. `$$` can be used to denote the `$` character. Examples: * `Failed to load '$0' which helps debug $1 the first time it is loaded. Again, $0 is very important.` * `Please pay $$10 to use $0 instead of $1.`",
      })
      .exactOptional(),
    parameters: z
      .array(z.string())
      .meta({ description: 'Optional parameters to be embedded into the message.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a message with parameters.' })

export type FormatMessage = z.infer<typeof FormatMessageSchema>

export const StatusMessageSchema = z
  .object({
    description: FormatMessageSchema.meta({ description: 'Status message text.' }).exactOptional(),
    isError: z
      .boolean()
      .meta({ description: 'Distinguishes errors from informational messages.' })
      .exactOptional(),
    refersTo: z
      .enum([
        'UNSPECIFIED',
        'BREAKPOINT_SOURCE_LOCATION',
        'BREAKPOINT_CONDITION',
        'BREAKPOINT_EXPRESSION',
        'BREAKPOINT_AGE',
        'BREAKPOINT_CANARY_FAILED',
        'VARIABLE_NAME',
        'VARIABLE_VALUE',
      ])
      .meta({ description: 'Reference to which the message applies.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a contextual status message. The message can indicate an error or informational status, and refer to specific parts of the containing object. For example, the `Breakpoint.status` field can indicate an error referring to the `BREAKPOINT_SOURCE_LOCATION` with the message `Location not found`.',
  })

export type StatusMessage = z.infer<typeof StatusMessageSchema>

type VariableType = {
  members?: VariableType[]
  name?: string
  status?: z.infer<typeof StatusMessageSchema>
  type?: string
  value?: string
  varTableIndex?: number
}

export const VariableSchema: z.ZodType<VariableType> = z
  .object({
    members: z
      .array(z.lazy(() => VariableSchema))
      .meta({ description: 'Members contained or pointed to by the variable.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the variable, if any.' }).exactOptional(),
    status: StatusMessageSchema.meta({
      description:
        'Status associated with the variable. This field will usually stay unset. A status of a single variable only applies to that variable or expression. The rest of breakpoint data still remains valid. Variables might be reported in error state even when breakpoint is not in final state. The message may refer to variable name with `refers_to` set to `VARIABLE_NAME`. Alternatively `refers_to` will be set to `VARIABLE_VALUE`. In either case variable value and members will be unset. Example of error message applied to name: `Invalid expression syntax`. Example of information message applied to value: `Not captured`. Examples of error message applied to value: * `Malformed string`, * `Field f not found in class C` * `Null pointer dereference`',
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Variable type (e.g. `MyClass`). If the variable is split with `var_table_index`, `type` goes next to `value`. The interpretation of a type is agent specific. It is recommended to include the dynamic type rather than a static type of an object.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'Simple value of the variable.' }).exactOptional(),
    varTableIndex: z
      .int32()
      .meta({
        description:
          'Reference to a variable in the shared variable table. More than one variable can reference the same variable in the table. The `var_table_index` field is an index into `variable_table` in Breakpoint.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a variable or an argument possibly of a compound object type. Note how the following variables are represented: 1) A simple variable: int x = 5 { name: "x", value: "5", type: "int" } // Captured variable 2) A compound object: struct T { int m1; int m2; }; T x = { 3, 7 }; { // Captured variable name: "x", type: "T", members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } 3) A pointer where the pointee was captured: T x = { 3, 7 }; T* p = &x; { // Captured variable name: "p", type: "T*", value: "0x00500500", members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } 4) A pointer where the pointee was not captured: T* p = new T; { // Captured variable name: "p", type: "T*", value: "0x00400400" status { is_error: true, description { format: "unavailable" } } } The status should describe the reason for the missing value, such as ``, ``, ``. Note that a null pointer should not have members. 5) An unnamed value: int* p = new int(7); { // Captured variable name: "p", value: "0x00500500", type: "int*", members { value: "7", type: "int" } } 6) An unnamed pointer where the pointee was not captured: int* p = new int(7); int** pp = &p; { // Captured variable name: "pp", value: "0x00500500", type: "int**", members { value: "0x00400400", type: "int*" status { is_error: true, description: { format: "unavailable" } } } } } To optimize computation, memory and network traffic, variables that repeat in the output multiple times can be stored once in a shared variable table and be referenced using the `var_table_index` field. The variables stored in the shared table are nameless and are essentially a partition of the complete variable. To reconstruct the complete variable, merge the referencing variable with the referenced variable. When using the shared variable table, the following variables: T x = { 3, 7 }; T* p = &x; T& r = x; { name: "x", var_table_index: 3, type: "T" } // Captured variables { name: "p", value "0x00500500", type="T*", var_table_index: 3 } { name: "r", type="T&", var_table_index: 3 } { // Shared variable table entry #3: members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } Note that the pointer address is stored with the referencing variable and not with the referenced variable. This allows the referenced variable to be shared between pointers and references. The type field is optional. The debugger agent may or may not support it.',
  })

export type Variable = z.infer<typeof VariableSchema>

export const SourceLocationSchema = z
  .object({
    column: z
      .int32()
      .meta({
        description:
          'Column within a line. The first column in a line as the value `1`. Agents that do not support setting breakpoints on specific columns ignore this field.',
      })
      .exactOptional(),
    line: z
      .int32()
      .meta({ description: 'Line inside the file. The first line in the file has the value `1`.' })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'Path to the source file within the source context of the target binary.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a location in the source code.' })

export type SourceLocation = z.infer<typeof SourceLocationSchema>

export const StackFrameSchema = z
  .object({
    arguments: z
      .array(VariableSchema)
      .meta({
        description:
          'Set of arguments passed to this function. Note that this might not be populated for all stack frames.',
      })
      .exactOptional(),
    function: z
      .string()
      .meta({ description: 'Demangled function name at the call site.' })
      .exactOptional(),
    locals: z
      .array(VariableSchema)
      .meta({
        description:
          'Set of local variables at the stack frame location. Note that this might not be populated for all stack frames.',
      })
      .exactOptional(),
    location: SourceLocationSchema.meta({
      description: 'Source location of the call site.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a stack frame context.' })

export type StackFrame = z.infer<typeof StackFrameSchema>

export const BreakpointSchema = z
  .object({
    action: z
      .enum(['CAPTURE', 'LOG'])
      .meta({
        description:
          'Action that the agent should perform when the code at the breakpoint location is hit.',
      })
      .exactOptional(),
    canaryExpireTime: z
      .string()
      .meta({
        description:
          'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
      })
      .exactOptional(),
    condition: z
      .string()
      .meta({
        description:
          'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Time this breakpoint was created by the server in seconds resolution.',
      })
      .exactOptional(),
    evaluatedExpressions: z
      .array(VariableSchema)
      .meta({
        description:
          'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
      })
      .exactOptional(),
    expressions: z
      .array(z.string())
      .meta({
        description:
          'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
      })
      .exactOptional(),
    finalTime: z
      .string()
      .meta({
        description:
          'Time this breakpoint was finalized as seen by the server in seconds resolution.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Breakpoint identifier, unique in the scope of the debuggee.' })
      .exactOptional(),
    isFinalState: z
      .boolean()
      .meta({
        description:
          'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
      })
      .exactOptional(),
    location: SourceLocationSchema.meta({
      description: 'Breakpoint source location.',
    }).exactOptional(),
    logLevel: z
      .enum(['INFO', 'WARNING', 'ERROR'])
      .meta({
        description: 'Indicates the severity of the log. Only relevant when action is `LOG`.',
      })
      .exactOptional(),
    logMessageFormat: z
      .string()
      .meta({
        description:
          'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
      })
      .exactOptional(),
    stackFrames: z
      .array(StackFrameSchema)
      .meta({
        description:
          'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'STATE_CANARY_PENDING_AGENTS',
        'STATE_CANARY_ACTIVE',
        'STATE_ROLLING_TO_ALL',
        'STATE_IS_FINAL',
      ])
      .meta({ description: 'The current state of the breakpoint.' })
      .exactOptional(),
    status: StatusMessageSchema.meta({
      description:
        'Breakpoint status. The status includes an error flag and a human readable message. This field is usually unset. The message can be either informational or an error message. Regardless, clients should always display the text message back to the user. Error status indicates complete failure of the breakpoint. Example (non-final state): `Still loading symbols...` Examples (final state): * `Invalid line number` referring to location * `Field f not found in class C` referring to condition',
    }).exactOptional(),
    userEmail: z
      .string()
      .meta({ description: 'E-mail address of the user that created this breakpoint' })
      .exactOptional(),
    variableTable: z
      .array(VariableSchema)
      .meta({
        description:
          'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '------------------------------------------------------------------------------ ## Breakpoint (the resource) Represents the breakpoint specification, status and results.',
  })

export type Breakpoint = z.infer<typeof BreakpointSchema>

export const ProjectRepoIdSchema = z
  .object({
    projectId: z.string().meta({ description: 'The ID of the project.' }).exactOptional(),
    repoName: z
      .string()
      .meta({ description: 'The name of the repo. Leave empty for the default repo.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Selects a repo using a Google Cloud Platform project ID (e.g. winged-cargo-31) and a repo name within that project.',
  })

export type ProjectRepoId = z.infer<typeof ProjectRepoIdSchema>

export const RepoIdSchema = z
  .object({
    projectRepoId: ProjectRepoIdSchema.meta({
      description: 'A combination of a project ID and a repo name.',
    }).exactOptional(),
    uid: z
      .string()
      .meta({ description: 'A server-assigned, globally unique identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'A unique identifier for a cloud repo.' })

export type RepoId = z.infer<typeof RepoIdSchema>

export const CloudRepoSourceContextSchema = z
  .object({
    aliasContext: AliasContextSchema.meta({
      description: 'An alias, which may be a branch or tag.',
    }).exactOptional(),
    aliasName: z
      .string()
      .meta({ description: 'The name of an alias (branch, tag, etc.).' })
      .exactOptional(),
    repoId: RepoIdSchema.meta({ description: 'The ID of the repo.' }).exactOptional(),
    revisionId: z.string().meta({ description: 'A revision ID.' }).exactOptional(),
  })
  .meta({
    description:
      'A CloudRepoSourceContext denotes a particular revision in a cloud repo (a repo hosted by the Google Cloud Platform).',
  })

export type CloudRepoSourceContext = z.infer<typeof CloudRepoSourceContextSchema>

export const CloudWorkspaceIdSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "The unique name of the workspace within the repo. This is the name chosen by the client in the Source API's CreateWorkspace method.",
      })
      .exactOptional(),
    repoId: RepoIdSchema.meta({
      description: 'The ID of the repo containing the workspace.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A CloudWorkspaceId is a unique identifier for a cloud workspace. A cloud workspace is a place associated with a repo where modified files can be stored before they are committed.',
  })

export type CloudWorkspaceId = z.infer<typeof CloudWorkspaceIdSchema>

export const CloudWorkspaceSourceContextSchema = z
  .object({
    snapshotId: z
      .string()
      .meta({
        description:
          'The ID of the snapshot. An empty snapshot_id refers to the most recent snapshot.',
      })
      .exactOptional(),
    workspaceId: CloudWorkspaceIdSchema.meta({
      description: 'The ID of the workspace.',
    }).exactOptional(),
  })
  .meta({
    description: 'A CloudWorkspaceSourceContext denotes a workspace at a particular snapshot.',
  })

export type CloudWorkspaceSourceContext = z.infer<typeof CloudWorkspaceSourceContextSchema>

export const GerritSourceContextSchema = z
  .object({
    aliasContext: AliasContextSchema.meta({
      description: 'An alias, which may be a branch or tag.',
    }).exactOptional(),
    aliasName: z
      .string()
      .meta({ description: 'The name of an alias (branch, tag, etc.).' })
      .exactOptional(),
    gerritProject: z
      .string()
      .meta({
        description:
          'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is hostURI/project.',
      })
      .exactOptional(),
    hostUri: z
      .string()
      .meta({ description: 'The URI of a running Gerrit instance.' })
      .exactOptional(),
    revisionId: z.string().meta({ description: 'A revision (commit) ID.' }).exactOptional(),
  })
  .meta({ description: 'A SourceContext referring to a Gerrit project.' })

export type GerritSourceContext = z.infer<typeof GerritSourceContextSchema>

export const GitSourceContextSchema = z
  .object({
    revisionId: z.string().meta({ description: 'Git commit hash. required.' }).exactOptional(),
    url: z.string().meta({ description: 'Git repository URL.' }).exactOptional(),
  })
  .meta({
    description:
      'A GitSourceContext denotes a particular revision in a third party Git repository (e.g. GitHub).',
  })

export type GitSourceContext = z.infer<typeof GitSourceContextSchema>

export const SourceContextSchema = z
  .object({
    cloudRepo: CloudRepoSourceContextSchema.meta({
      description: 'A SourceContext referring to a revision in a cloud repo.',
    }).exactOptional(),
    cloudWorkspace: CloudWorkspaceSourceContextSchema.meta({
      description: 'A SourceContext referring to a snapshot in a cloud workspace.',
    }).exactOptional(),
    gerrit: GerritSourceContextSchema.meta({
      description: 'A SourceContext referring to a Gerrit project.',
    }).exactOptional(),
    git: GitSourceContextSchema.meta({
      description: 'A SourceContext referring to any third party Git repo (e.g. GitHub).',
    }).exactOptional(),
  })
  .meta({
    description:
      'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
  })

export type SourceContext = z.infer<typeof SourceContextSchema>

export const ExtendedSourceContextSchema = z
  .object({
    context: SourceContextSchema.meta({ description: 'Any source context.' }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels with user defined metadata.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An ExtendedSourceContext is a SourceContext combined with additional details describing the context.',
  })

export type ExtendedSourceContext = z.infer<typeof ExtendedSourceContextSchema>

export const DebuggeeSchema = z
  .object({
    agentVersion: z
      .string()
      .meta({
        description:
          'Version ID of the agent. Schema: `domain/language-platform/vmajor.minor` (for example `google.com/java-gcp/v1.1`).',
      })
      .exactOptional(),
    canaryMode: z
      .enum([
        'CANARY_MODE_UNSPECIFIED',
        'CANARY_MODE_ALWAYS_ENABLED',
        'CANARY_MODE_ALWAYS_DISABLED',
        'CANARY_MODE_DEFAULT_ENABLED',
        'CANARY_MODE_DEFAULT_DISABLED',
      ])
      .meta({ description: 'Used when setting breakpoint canary for this debuggee.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Human readable description of the debuggee. Including a human-readable project name, environment name and version information is recommended.',
      })
      .exactOptional(),
    extSourceContexts: z
      .array(ExtendedSourceContextSchema)
      .meta({
        description:
          'References to the locations and revisions of the source code used in the deployed application.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the debuggee generated by the controller service.',
      })
      .exactOptional(),
    isDisabled: z
      .boolean()
      .meta({
        description:
          'If set to `true`, indicates that the agent should disable itself and detach from the debuggee.',
      })
      .exactOptional(),
    isInactive: z
      .boolean()
      .meta({
        description:
          'If set to `true`, indicates that Controller service does not detect any activity from the debuggee agents and the application is possibly stopped.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A set of custom debuggee properties, populated by the agent, to be displayed to the user.',
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          'Project the debuggee is associated with. Use project number or id when registering a Google Cloud Platform project.',
      })
      .exactOptional(),
    sourceContexts: z
      .array(SourceContextSchema)
      .meta({
        description:
          'References to the locations and revisions of the source code used in the deployed application.',
      })
      .exactOptional(),
    status: StatusMessageSchema.meta({
      description:
        'Human readable message to be displayed to the user about this debuggee. Absence of this field indicates no status. The message can be either informational or an error status.',
    }).exactOptional(),
    uniquifier: z
      .string()
      .meta({
        description:
          'Uniquifier to further distinguish the application. It is possible that different applications might have identical values in the debuggee message, thus, incorrectly identified as a single application by the Controller service. This field adds salt to further distinguish the application. Agents should consider seeding this field with value that identifies the code, binary, configuration and environment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the debugged application. The application may include one or more replicated processes executing the same code. Each of these processes is attached with a debugger agent, carrying out the debugging commands. Agents attached to the same debuggee identify themselves as such by using exactly the same Debuggee message value when registering.',
  })

export type Debuggee = z.infer<typeof DebuggeeSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GetBreakpointResponseSchema = z
  .object({
    breakpoint: BreakpointSchema.meta({
      description:
        'Complete breakpoint state. The fields `id` and `location` are guaranteed to be set.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for getting breakpoint information.' })

export type GetBreakpointResponse = z.infer<typeof GetBreakpointResponseSchema>

export const ListActiveBreakpointsResponseSchema = z
  .object({
    breakpoints: z
      .array(BreakpointSchema)
      .meta({
        description:
          'List of all active breakpoints. The fields `id` and `location` are guaranteed to be set on each breakpoint.',
      })
      .exactOptional(),
    nextWaitToken: z
      .string()
      .meta({
        description:
          'A token that can be used in the next method call to block until the list of breakpoints changes.',
      })
      .exactOptional(),
    waitExpired: z
      .boolean()
      .meta({
        description:
          'If set to `true`, indicates that there is no change to the list of active breakpoints and the server-selected timeout has expired. The `breakpoints` field would be empty and should be ignored.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing active breakpoints.' })

export type ListActiveBreakpointsResponse = z.infer<typeof ListActiveBreakpointsResponseSchema>

export const ListBreakpointsResponseSchema = z
  .object({
    breakpoints: z
      .array(BreakpointSchema)
      .meta({
        description:
          'List of breakpoints matching the request. The fields `id` and `location` are guaranteed to be set on each breakpoint. The fields: `stack_frames`, `evaluated_expressions` and `variable_table` are cleared on each breakpoint regardless of its status.',
      })
      .exactOptional(),
    nextWaitToken: z
      .string()
      .meta({
        description:
          'A wait token that can be used in the next call to `list` (REST) or `ListBreakpoints` (RPC) to block until the list of breakpoints has changes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing breakpoints.' })

export type ListBreakpointsResponse = z.infer<typeof ListBreakpointsResponseSchema>

export const ListDebuggeesResponseSchema = z
  .object({
    debuggees: z
      .array(DebuggeeSchema)
      .meta({
        description:
          'List of debuggees accessible to the calling user. The fields `debuggee.id` and `description` are guaranteed to be set. The `description` field is a human readable field provided by agents and can be displayed to users.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing debuggees.' })

export type ListDebuggeesResponse = z.infer<typeof ListDebuggeesResponseSchema>

export const RegisterDebuggeeRequestSchema = z
  .object({
    debuggee: DebuggeeSchema.meta({
      description:
        'Required. Debuggee information to register. The fields `project`, `uniquifier`, `description` and `agent_version` of the debuggee must be set.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to register a debuggee.' })

export type RegisterDebuggeeRequest = z.infer<typeof RegisterDebuggeeRequestSchema>

export const RegisterDebuggeeResponseSchema = z
  .object({
    agentId: z
      .string()
      .meta({
        description:
          'A unique ID generated for the agent. Each RegisterDebuggee request will generate a new agent ID.',
      })
      .exactOptional(),
    debuggee: DebuggeeSchema.meta({
      description:
        'Debuggee resource. The field `id` is guaranteed to be set (in addition to the echoed fields). If the field `is_disabled` is set to `true`, the agent should disable itself by removing all breakpoints and detaching from the application. It should however continue to poll `RegisterDebuggee` until reenabled.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for registering a debuggee.' })

export type RegisterDebuggeeResponse = z.infer<typeof RegisterDebuggeeResponseSchema>

export const SetBreakpointResponseSchema = z
  .object({
    breakpoint: BreakpointSchema.meta({
      description:
        'Breakpoint resource. The field `id` is guaranteed to be set (in addition to the echoed fields).',
    }).exactOptional(),
  })
  .meta({ description: 'Response for setting a breakpoint.' })

export type SetBreakpointResponse = z.infer<typeof SetBreakpointResponseSchema>

export const UpdateActiveBreakpointRequestSchema = z
  .object({
    breakpoint: BreakpointSchema.meta({
      description:
        'Required. Updated breakpoint information. The field `id` must be set. The agent must echo all Breakpoint specification fields in the update.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to update an active breakpoint.' })

export type UpdateActiveBreakpointRequest = z.infer<typeof UpdateActiveBreakpointRequestSchema>

export const UpdateActiveBreakpointResponseSchema = z
  .object({})
  .meta({
    description:
      'Response for updating an active breakpoint. The message is defined to allow future extensions.',
  })

export type UpdateActiveBreakpointResponse = z.infer<typeof UpdateActiveBreakpointResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RegisterDebuggeeRequestSchema,
  response: RegisterDebuggeeResponseSchema,
})

export const getV2ControllerDebuggeesDebuggeeIdBreakpointsHandler = defineHandler({
  param: z.object({ debuggeeId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    agentId: z.string().exactOptional(),
    successOnTimeout: z.stringbool().exactOptional(),
    waitToken: z.string().exactOptional(),
  }),
  response: ListActiveBreakpointsResponseSchema,
})

export const putV2ControllerDebuggeesDebuggeeIdBreakpointsIdHandler = defineHandler({
  param: z.object({ debuggeeId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UpdateActiveBreakpointRequestSchema,
  response: UpdateActiveBreakpointResponseSchema,
})

export const getV2DebuggerDebuggeesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    clientVersion: z.string().exactOptional(),
    includeInactive: z.stringbool().exactOptional(),
    project: z.string().exactOptional(),
  }),
  response: ListDebuggeesResponseSchema,
})

export const getV2DebuggerDebuggeesDebuggeeIdBreakpointsHandler = defineHandler({
  param: z.object({ debuggeeId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'action.value': z.enum(['CAPTURE', 'LOG']).exactOptional(),
    clientVersion: z.string().exactOptional(),
    includeAllUsers: z.stringbool().exactOptional(),
    includeInactive: z.stringbool().exactOptional(),
    stripResults: z.stringbool().exactOptional(),
    waitToken: z.string().exactOptional(),
  }),
  response: ListBreakpointsResponseSchema,
})

export const postV2DebuggerDebuggeesDebuggeeIdBreakpointsSetHandler = defineHandler({
  param: z.object({ debuggeeId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    canaryOption: z
      .enum(['CANARY_OPTION_UNSPECIFIED', 'CANARY_OPTION_TRY_ENABLE', 'CANARY_OPTION_TRY_DISABLE'])
      .exactOptional(),
    clientVersion: z.string().exactOptional(),
  }),
  json: BreakpointSchema,
  response: SetBreakpointResponseSchema,
})

export const getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler = defineHandler({
  param: z.object({ debuggeeId: z.string(), breakpointId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    clientVersion: z.string().exactOptional(),
  }),
  response: GetBreakpointResponseSchema,
})

export const deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler = defineHandler({
  param: z.object({ debuggeeId: z.string(), breakpointId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    clientVersion: z.string().exactOptional(),
  }),
  response: EmptySchema,
})
