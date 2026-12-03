import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AliasContextSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(
        v.picklist(['ANY', 'FIXED', 'MOVABLE', 'OTHER']),
        v.description('The alias kind.'),
      ),
      name: v.pipe(v.string(), v.description('The alias name.')),
    }),
  ),
  v.description('An alias to a repo revision.'),
)

export type AliasContext = v.InferOutput<typeof AliasContextSchema>

export const FormatMessageSchema = v.pipe(
  v.partial(
    v.object({
      format: v.pipe(
        v.string(),
        v.description(
          "Format template for the message. The `format` uses placeholders `$0`, `$1`, etc. to reference parameters. `$$` can be used to denote the `$` character. Examples: * `Failed to load '$0' which helps debug $1 the first time it is loaded. Again, $0 is very important.` * `Please pay $$10 to use $0 instead of $1.`",
        ),
      ),
      parameters: v.pipe(
        v.array(v.string()),
        v.description('Optional parameters to be embedded into the message.'),
      ),
    }),
  ),
  v.description('Represents a message with parameters.'),
)

export type FormatMessage = v.InferOutput<typeof FormatMessageSchema>

export const StatusMessageSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(FormatMessageSchema, v.description('Status message text.')),
      isError: v.pipe(
        v.boolean(),
        v.description('Distinguishes errors from informational messages.'),
      ),
      refersTo: v.pipe(
        v.picklist([
          'UNSPECIFIED',
          'BREAKPOINT_SOURCE_LOCATION',
          'BREAKPOINT_CONDITION',
          'BREAKPOINT_EXPRESSION',
          'BREAKPOINT_AGE',
          'BREAKPOINT_CANARY_FAILED',
          'VARIABLE_NAME',
          'VARIABLE_VALUE',
        ]),
        v.description('Reference to which the message applies.'),
      ),
    }),
  ),
  v.description(
    'Represents a contextual status message. The message can indicate an error or informational status, and refer to specific parts of the containing object. For example, the `Breakpoint.status` field can indicate an error referring to the `BREAKPOINT_SOURCE_LOCATION` with the message `Location not found`.',
  ),
)

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

type VariableType = {
  members?: VariableType[] | undefined
  name?: string | undefined
  status?: v.InferOutput<typeof StatusMessageSchema> | undefined
  type?: string | undefined
  value?: string | undefined
  varTableIndex?: number | undefined
}

export const VariableSchema: v.GenericSchema<VariableType> = v.pipe(
  v.partial(
    v.object({
      members: v.pipe(
        v.array(v.lazy(() => VariableSchema)),
        v.description('Members contained or pointed to by the variable.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the variable, if any.')),
      status: v.pipe(
        StatusMessageSchema,
        v.description(
          'Status associated with the variable. This field will usually stay unset. A status of a single variable only applies to that variable or expression. The rest of breakpoint data still remains valid. Variables might be reported in error state even when breakpoint is not in final state. The message may refer to variable name with `refers_to` set to `VARIABLE_NAME`. Alternatively `refers_to` will be set to `VARIABLE_VALUE`. In either case variable value and members will be unset. Example of error message applied to name: `Invalid expression syntax`. Example of information message applied to value: `Not captured`. Examples of error message applied to value: * `Malformed string`, * `Field f not found in class C` * `Null pointer dereference`',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Variable type (e.g. `MyClass`). If the variable is split with `var_table_index`, `type` goes next to `value`. The interpretation of a type is agent specific. It is recommended to include the dynamic type rather than a static type of an object.',
        ),
      ),
      value: v.pipe(v.string(), v.description('Simple value of the variable.')),
      varTableIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Reference to a variable in the shared variable table. More than one variable can reference the same variable in the table. The `var_table_index` field is an index into `variable_table` in Breakpoint.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a variable or an argument possibly of a compound object type. Note how the following variables are represented: 1) A simple variable: int x = 5 { name: "x", value: "5", type: "int" } // Captured variable 2) A compound object: struct T { int m1; int m2; }; T x = { 3, 7 }; { // Captured variable name: "x", type: "T", members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } 3) A pointer where the pointee was captured: T x = { 3, 7 }; T* p = &x; { // Captured variable name: "p", type: "T*", value: "0x00500500", members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } 4) A pointer where the pointee was not captured: T* p = new T; { // Captured variable name: "p", type: "T*", value: "0x00400400" status { is_error: true, description { format: "unavailable" } } } The status should describe the reason for the missing value, such as ``, ``, ``. Note that a null pointer should not have members. 5) An unnamed value: int* p = new int(7); { // Captured variable name: "p", value: "0x00500500", type: "int*", members { value: "7", type: "int" } } 6) An unnamed pointer where the pointee was not captured: int* p = new int(7); int** pp = &p; { // Captured variable name: "pp", value: "0x00500500", type: "int**", members { value: "0x00400400", type: "int*" status { is_error: true, description: { format: "unavailable" } } } } } To optimize computation, memory and network traffic, variables that repeat in the output multiple times can be stored once in a shared variable table and be referenced using the `var_table_index` field. The variables stored in the shared table are nameless and are essentially a partition of the complete variable. To reconstruct the complete variable, merge the referencing variable with the referenced variable. When using the shared variable table, the following variables: T x = { 3, 7 }; T* p = &x; T& r = x; { name: "x", var_table_index: 3, type: "T" } // Captured variables { name: "p", value "0x00500500", type="T*", var_table_index: 3 } { name: "r", type="T&", var_table_index: 3 } { // Shared variable table entry #3: members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } Note that the pointer address is stored with the referencing variable and not with the referenced variable. This allows the referenced variable to be shared between pointers and references. The type field is optional. The debugger agent may or may not support it.',
  ),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const SourceLocationSchema = v.pipe(
  v.partial(
    v.object({
      column: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Column within a line. The first column in a line as the value `1`. Agents that do not support setting breakpoints on specific columns ignore this field.',
        ),
      ),
      line: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Line inside the file. The first line in the file has the value `1`.'),
      ),
      path: v.pipe(
        v.string(),
        v.description('Path to the source file within the source context of the target binary.'),
      ),
    }),
  ),
  v.description('Represents a location in the source code.'),
)

export type SourceLocation = v.InferOutput<typeof SourceLocationSchema>

export const StackFrameSchema = v.pipe(
  v.partial(
    v.object({
      arguments: v.pipe(
        v.array(VariableSchema),
        v.description(
          'Set of arguments passed to this function. Note that this might not be populated for all stack frames.',
        ),
      ),
      function: v.pipe(v.string(), v.description('Demangled function name at the call site.')),
      locals: v.pipe(
        v.array(VariableSchema),
        v.description(
          'Set of local variables at the stack frame location. Note that this might not be populated for all stack frames.',
        ),
      ),
      location: v.pipe(SourceLocationSchema, v.description('Source location of the call site.')),
    }),
  ),
  v.description('Represents a stack frame context.'),
)

export type StackFrame = v.InferOutput<typeof StackFrameSchema>

export const BreakpointSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist(['CAPTURE', 'LOG']),
        v.description(
          'Action that the agent should perform when the code at the breakpoint location is hit.',
        ),
      ),
      canaryExpireTime: v.pipe(
        v.string(),
        v.description(
          'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
        ),
      ),
      condition: v.pipe(
        v.string(),
        v.description(
          'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Time this breakpoint was created by the server in seconds resolution.'),
      ),
      evaluatedExpressions: v.pipe(
        v.array(VariableSchema),
        v.description(
          'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
        ),
      ),
      expressions: v.pipe(
        v.array(v.string()),
        v.description(
          'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
        ),
      ),
      finalTime: v.pipe(
        v.string(),
        v.description(
          'Time this breakpoint was finalized as seen by the server in seconds resolution.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('Breakpoint identifier, unique in the scope of the debuggee.'),
      ),
      isFinalState: v.pipe(
        v.boolean(),
        v.description(
          'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
        ),
      ),
      location: v.pipe(SourceLocationSchema, v.description('Breakpoint source location.')),
      logLevel: v.pipe(
        v.picklist(['INFO', 'WARNING', 'ERROR']),
        v.description('Indicates the severity of the log. Only relevant when action is `LOG`.'),
      ),
      logMessageFormat: v.pipe(
        v.string(),
        v.description(
          'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
        ),
      ),
      stackFrames: v.pipe(
        v.array(StackFrameSchema),
        v.description(
          'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'STATE_CANARY_PENDING_AGENTS',
          'STATE_CANARY_ACTIVE',
          'STATE_ROLLING_TO_ALL',
          'STATE_IS_FINAL',
        ]),
        v.description('The current state of the breakpoint.'),
      ),
      status: v.pipe(
        StatusMessageSchema,
        v.description(
          'Breakpoint status. The status includes an error flag and a human readable message. This field is usually unset. The message can be either informational or an error message. Regardless, clients should always display the text message back to the user. Error status indicates complete failure of the breakpoint. Example (non-final state): `Still loading symbols...` Examples (final state): * `Invalid line number` referring to location * `Field f not found in class C` referring to condition',
        ),
      ),
      userEmail: v.pipe(
        v.string(),
        v.description('E-mail address of the user that created this breakpoint'),
      ),
      variableTable: v.pipe(
        v.array(VariableSchema),
        v.description(
          'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
        ),
      ),
    }),
  ),
  v.description(
    '------------------------------------------------------------------------------ ## Breakpoint (the resource) Represents the breakpoint specification, status and results.',
  ),
)

export type Breakpoint = v.InferOutput<typeof BreakpointSchema>

export const ProjectRepoIdSchema = v.pipe(
  v.partial(
    v.object({
      projectId: v.pipe(v.string(), v.description('The ID of the project.')),
      repoName: v.pipe(
        v.string(),
        v.description('The name of the repo. Leave empty for the default repo.'),
      ),
    }),
  ),
  v.description(
    'Selects a repo using a Google Cloud Platform project ID (e.g. winged-cargo-31) and a repo name within that project.',
  ),
)

export type ProjectRepoId = v.InferOutput<typeof ProjectRepoIdSchema>

export const RepoIdSchema = v.pipe(
  v.partial(
    v.object({
      projectRepoId: v.pipe(
        ProjectRepoIdSchema,
        v.description('A combination of a project ID and a repo name.'),
      ),
      uid: v.pipe(v.string(), v.description('A server-assigned, globally unique identifier.')),
    }),
  ),
  v.description('A unique identifier for a cloud repo.'),
)

export type RepoId = v.InferOutput<typeof RepoIdSchema>

export const CloudRepoSourceContextSchema = v.pipe(
  v.partial(
    v.object({
      aliasContext: v.pipe(
        AliasContextSchema,
        v.description('An alias, which may be a branch or tag.'),
      ),
      aliasName: v.pipe(v.string(), v.description('The name of an alias (branch, tag, etc.).')),
      repoId: v.pipe(RepoIdSchema, v.description('The ID of the repo.')),
      revisionId: v.pipe(v.string(), v.description('A revision ID.')),
    }),
  ),
  v.description(
    'A CloudRepoSourceContext denotes a particular revision in a cloud repo (a repo hosted by the Google Cloud Platform).',
  ),
)

export type CloudRepoSourceContext = v.InferOutput<typeof CloudRepoSourceContextSchema>

export const CloudWorkspaceIdSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          "The unique name of the workspace within the repo. This is the name chosen by the client in the Source API's CreateWorkspace method.",
        ),
      ),
      repoId: v.pipe(RepoIdSchema, v.description('The ID of the repo containing the workspace.')),
    }),
  ),
  v.description(
    'A CloudWorkspaceId is a unique identifier for a cloud workspace. A cloud workspace is a place associated with a repo where modified files can be stored before they are committed.',
  ),
)

export type CloudWorkspaceId = v.InferOutput<typeof CloudWorkspaceIdSchema>

export const CloudWorkspaceSourceContextSchema = v.pipe(
  v.partial(
    v.object({
      snapshotId: v.pipe(
        v.string(),
        v.description(
          'The ID of the snapshot. An empty snapshot_id refers to the most recent snapshot.',
        ),
      ),
      workspaceId: v.pipe(CloudWorkspaceIdSchema, v.description('The ID of the workspace.')),
    }),
  ),
  v.description('A CloudWorkspaceSourceContext denotes a workspace at a particular snapshot.'),
)

export type CloudWorkspaceSourceContext = v.InferOutput<typeof CloudWorkspaceSourceContextSchema>

export const GerritSourceContextSchema = v.pipe(
  v.partial(
    v.object({
      aliasContext: v.pipe(
        AliasContextSchema,
        v.description('An alias, which may be a branch or tag.'),
      ),
      aliasName: v.pipe(v.string(), v.description('The name of an alias (branch, tag, etc.).')),
      gerritProject: v.pipe(
        v.string(),
        v.description(
          'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is hostURI/project.',
        ),
      ),
      hostUri: v.pipe(v.string(), v.description('The URI of a running Gerrit instance.')),
      revisionId: v.pipe(v.string(), v.description('A revision (commit) ID.')),
    }),
  ),
  v.description('A SourceContext referring to a Gerrit project.'),
)

export type GerritSourceContext = v.InferOutput<typeof GerritSourceContextSchema>

export const GitSourceContextSchema = v.pipe(
  v.partial(
    v.object({
      revisionId: v.pipe(v.string(), v.description('Git commit hash. required.')),
      url: v.pipe(v.string(), v.description('Git repository URL.')),
    }),
  ),
  v.description(
    'A GitSourceContext denotes a particular revision in a third party Git repository (e.g. GitHub).',
  ),
)

export type GitSourceContext = v.InferOutput<typeof GitSourceContextSchema>

export const SourceContextSchema = v.pipe(
  v.partial(
    v.object({
      cloudRepo: v.pipe(
        CloudRepoSourceContextSchema,
        v.description('A SourceContext referring to a revision in a cloud repo.'),
      ),
      cloudWorkspace: v.pipe(
        CloudWorkspaceSourceContextSchema,
        v.description('A SourceContext referring to a snapshot in a cloud workspace.'),
      ),
      gerrit: v.pipe(
        GerritSourceContextSchema,
        v.description('A SourceContext referring to a Gerrit project.'),
      ),
      git: v.pipe(
        GitSourceContextSchema,
        v.description('A SourceContext referring to any third party Git repo (e.g. GitHub).'),
      ),
    }),
  ),
  v.description(
    'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
  ),
)

export type SourceContext = v.InferOutput<typeof SourceContextSchema>

export const ExtendedSourceContextSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(SourceContextSchema, v.description('Any source context.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Labels with user defined metadata.'),
      ),
    }),
  ),
  v.description(
    'An ExtendedSourceContext is a SourceContext combined with additional details describing the context.',
  ),
)

export type ExtendedSourceContext = v.InferOutput<typeof ExtendedSourceContextSchema>

export const DebuggeeSchema = v.pipe(
  v.partial(
    v.object({
      agentVersion: v.pipe(
        v.string(),
        v.description(
          'Version ID of the agent. Schema: `domain/language-platform/vmajor.minor` (for example `google.com/java-gcp/v1.1`).',
        ),
      ),
      canaryMode: v.pipe(
        v.picklist([
          'CANARY_MODE_UNSPECIFIED',
          'CANARY_MODE_ALWAYS_ENABLED',
          'CANARY_MODE_ALWAYS_DISABLED',
          'CANARY_MODE_DEFAULT_ENABLED',
          'CANARY_MODE_DEFAULT_DISABLED',
        ]),
        v.description('Used when setting breakpoint canary for this debuggee.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Human readable description of the debuggee. Including a human-readable project name, environment name and version information is recommended.',
        ),
      ),
      extSourceContexts: v.pipe(
        v.array(ExtendedSourceContextSchema),
        v.description(
          'References to the locations and revisions of the source code used in the deployed application.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the debuggee generated by the controller service.'),
      ),
      isDisabled: v.pipe(
        v.boolean(),
        v.description(
          'If set to `true`, indicates that the agent should disable itself and detach from the debuggee.',
        ),
      ),
      isInactive: v.pipe(
        v.boolean(),
        v.description(
          'If set to `true`, indicates that Controller service does not detect any activity from the debuggee agents and the application is possibly stopped.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A set of custom debuggee properties, populated by the agent, to be displayed to the user.',
        ),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          'Project the debuggee is associated with. Use project number or id when registering a Google Cloud Platform project.',
        ),
      ),
      sourceContexts: v.pipe(
        v.array(SourceContextSchema),
        v.description(
          'References to the locations and revisions of the source code used in the deployed application.',
        ),
      ),
      status: v.pipe(
        StatusMessageSchema,
        v.description(
          'Human readable message to be displayed to the user about this debuggee. Absence of this field indicates no status. The message can be either informational or an error status.',
        ),
      ),
      uniquifier: v.pipe(
        v.string(),
        v.description(
          'Uniquifier to further distinguish the application. It is possible that different applications might have identical values in the debuggee message, thus, incorrectly identified as a single application by the Controller service. This field adds salt to further distinguish the application. Agents should consider seeding this field with value that identifies the code, binary, configuration and environment.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents the debugged application. The application may include one or more replicated processes executing the same code. Each of these processes is attached with a debugger agent, carrying out the debugging commands. Agents attached to the same debuggee identify themselves as such by using exactly the same Debuggee message value when registering.',
  ),
)

export type Debuggee = v.InferOutput<typeof DebuggeeSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GetBreakpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      breakpoint: v.pipe(
        BreakpointSchema,
        v.description(
          'Complete breakpoint state. The fields `id` and `location` are guaranteed to be set.',
        ),
      ),
    }),
  ),
  v.description('Response for getting breakpoint information.'),
)

export type GetBreakpointResponse = v.InferOutput<typeof GetBreakpointResponseSchema>

export const ListActiveBreakpointsResponseSchema = v.pipe(
  v.partial(
    v.object({
      breakpoints: v.pipe(
        v.array(BreakpointSchema),
        v.description(
          'List of all active breakpoints. The fields `id` and `location` are guaranteed to be set on each breakpoint.',
        ),
      ),
      nextWaitToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be used in the next method call to block until the list of breakpoints changes.',
        ),
      ),
      waitExpired: v.pipe(
        v.boolean(),
        v.description(
          'If set to `true`, indicates that there is no change to the list of active breakpoints and the server-selected timeout has expired. The `breakpoints` field would be empty and should be ignored.',
        ),
      ),
    }),
  ),
  v.description('Response for listing active breakpoints.'),
)

export type ListActiveBreakpointsResponse = v.InferOutput<
  typeof ListActiveBreakpointsResponseSchema
>

export const ListBreakpointsResponseSchema = v.pipe(
  v.partial(
    v.object({
      breakpoints: v.pipe(
        v.array(BreakpointSchema),
        v.description(
          'List of breakpoints matching the request. The fields `id` and `location` are guaranteed to be set on each breakpoint. The fields: `stack_frames`, `evaluated_expressions` and `variable_table` are cleared on each breakpoint regardless of its status.',
        ),
      ),
      nextWaitToken: v.pipe(
        v.string(),
        v.description(
          'A wait token that can be used in the next call to `list` (REST) or `ListBreakpoints` (RPC) to block until the list of breakpoints has changes.',
        ),
      ),
    }),
  ),
  v.description('Response for listing breakpoints.'),
)

export type ListBreakpointsResponse = v.InferOutput<typeof ListBreakpointsResponseSchema>

export const ListDebuggeesResponseSchema = v.pipe(
  v.partial(
    v.object({
      debuggees: v.pipe(
        v.array(DebuggeeSchema),
        v.description(
          'List of debuggees accessible to the calling user. The fields `debuggee.id` and `description` are guaranteed to be set. The `description` field is a human readable field provided by agents and can be displayed to users.',
        ),
      ),
    }),
  ),
  v.description('Response for listing debuggees.'),
)

export type ListDebuggeesResponse = v.InferOutput<typeof ListDebuggeesResponseSchema>

export const RegisterDebuggeeRequestSchema = v.pipe(
  v.partial(
    v.object({
      debuggee: v.pipe(
        DebuggeeSchema,
        v.description(
          'Required. Debuggee information to register. The fields `project`, `uniquifier`, `description` and `agent_version` of the debuggee must be set.',
        ),
      ),
    }),
  ),
  v.description('Request to register a debuggee.'),
)

export type RegisterDebuggeeRequest = v.InferOutput<typeof RegisterDebuggeeRequestSchema>

export const RegisterDebuggeeResponseSchema = v.pipe(
  v.partial(
    v.object({
      agentId: v.pipe(
        v.string(),
        v.description(
          'A unique ID generated for the agent. Each RegisterDebuggee request will generate a new agent ID.',
        ),
      ),
      debuggee: v.pipe(
        DebuggeeSchema,
        v.description(
          'Debuggee resource. The field `id` is guaranteed to be set (in addition to the echoed fields). If the field `is_disabled` is set to `true`, the agent should disable itself by removing all breakpoints and detaching from the application. It should however continue to poll `RegisterDebuggee` until reenabled.',
        ),
      ),
    }),
  ),
  v.description('Response for registering a debuggee.'),
)

export type RegisterDebuggeeResponse = v.InferOutput<typeof RegisterDebuggeeResponseSchema>

export const SetBreakpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      breakpoint: v.pipe(
        BreakpointSchema,
        v.description(
          'Breakpoint resource. The field `id` is guaranteed to be set (in addition to the echoed fields).',
        ),
      ),
    }),
  ),
  v.description('Response for setting a breakpoint.'),
)

export type SetBreakpointResponse = v.InferOutput<typeof SetBreakpointResponseSchema>

export const UpdateActiveBreakpointRequestSchema = v.pipe(
  v.partial(
    v.object({
      breakpoint: v.pipe(
        BreakpointSchema,
        v.description(
          'Required. Updated breakpoint information. The field `id` must be set. The agent must echo all Breakpoint specification fields in the update.',
        ),
      ),
    }),
  ),
  v.description('Request to update an active breakpoint.'),
)

export type UpdateActiveBreakpointRequest = v.InferOutput<
  typeof UpdateActiveBreakpointRequestSchema
>

export const UpdateActiveBreakpointResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response for updating an active breakpoint. The message is defined to allow future extensions.',
  ),
)

export type UpdateActiveBreakpointResponse = v.InferOutput<
  typeof UpdateActiveBreakpointResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RegisterDebuggeeRequestSchema,
  response: RegisterDebuggeeResponseSchema,
})

export const getV2ControllerDebuggeesDebuggeeIdBreakpointsHandler = defineHandler({
  param: v.object({ debuggeeId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      agentId: v.string(),
      successOnTimeout: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      waitToken: v.string(),
    }),
  ),
  response: ListActiveBreakpointsResponseSchema,
})

export const putV2ControllerDebuggeesDebuggeeIdBreakpointsIdHandler = defineHandler({
  param: v.object({ debuggeeId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UpdateActiveBreakpointRequestSchema,
  response: UpdateActiveBreakpointResponseSchema,
})

export const getV2DebuggerDebuggeesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      clientVersion: v.string(),
      includeInactive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      project: v.string(),
    }),
  ),
  response: ListDebuggeesResponseSchema,
})

export const getV2DebuggerDebuggeesDebuggeeIdBreakpointsHandler = defineHandler({
  param: v.object({ debuggeeId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'action.value': v.picklist(['CAPTURE', 'LOG']),
      clientVersion: v.string(),
      includeAllUsers: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeInactive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      stripResults: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      waitToken: v.string(),
    }),
  ),
  response: ListBreakpointsResponseSchema,
})

export const postV2DebuggerDebuggeesDebuggeeIdBreakpointsSetHandler = defineHandler({
  param: v.object({ debuggeeId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      canaryOption: v.picklist([
        'CANARY_OPTION_UNSPECIFIED',
        'CANARY_OPTION_TRY_ENABLE',
        'CANARY_OPTION_TRY_DISABLE',
      ]),
      clientVersion: v.string(),
    }),
  ),
  json: BreakpointSchema,
  response: SetBreakpointResponseSchema,
})

export const getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler = defineHandler({
  param: v.object({ debuggeeId: v.string(), breakpointId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      clientVersion: v.string(),
    }),
  ),
  response: GetBreakpointResponseSchema,
})

export const deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler = defineHandler({
  param: v.object({ debuggeeId: v.string(), breakpointId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      clientVersion: v.string(),
    }),
  ),
  response: EmptySchema,
})
