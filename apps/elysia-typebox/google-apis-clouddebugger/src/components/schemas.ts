import { t } from 'elysia'

export const AliasContextSchema = t.Object(
  {
    kind: t.Optional(
      t.UnionEnum(['ANY', 'FIXED', 'MOVABLE', 'OTHER'], {
        description: 'The alias kind.',
        default: undefined,
      }),
    ),
    name: t.Optional(t.String({ description: 'The alias name.' })),
  },
  { description: 'An alias to a repo revision.' },
)

export const FormatMessageSchema = t.Object(
  {
    format: t.Optional(
      t.String({
        description:
          "Format template for the message. The `format` uses placeholders `$0`, `$1`, etc. to reference parameters. `$$` can be used to denote the `$` character. Examples: * `Failed to load '$0' which helps debug $1 the first time it is loaded. Again, $0 is very important.` * `Please pay $$10 to use $0 instead of $1.`",
      }),
    ),
    parameters: t.Optional(
      t.Array(t.String(), { description: 'Optional parameters to be embedded into the message.' }),
    ),
  },
  { description: 'Represents a message with parameters.' },
)

export const StatusMessageSchema = t.Object(
  {
    description: t.Optional(FormatMessageSchema),
    isError: t.Optional(
      t.Boolean({ description: 'Distinguishes errors from informational messages.' }),
    ),
    refersTo: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'BREAKPOINT_SOURCE_LOCATION',
          'BREAKPOINT_CONDITION',
          'BREAKPOINT_EXPRESSION',
          'BREAKPOINT_AGE',
          'BREAKPOINT_CANARY_FAILED',
          'VARIABLE_NAME',
          'VARIABLE_VALUE',
        ],
        { description: 'Reference to which the message applies.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Represents a contextual status message. The message can indicate an error or informational status, and refer to specific parts of the containing object. For example, the `Breakpoint.status` field can indicate an error referring to the `BREAKPOINT_SOURCE_LOCATION` with the message `Location not found`.',
  },
)

export const VariableSchema = t.Recursive((Self) =>
  t.Object(
    {
      members: t.Optional(
        t.Array(Self, { description: 'Members contained or pointed to by the variable.' }),
      ),
      name: t.Optional(t.String({ description: 'Name of the variable, if any.' })),
      status: t.Optional(StatusMessageSchema),
      type: t.Optional(
        t.String({
          description:
            'Variable type (e.g. `MyClass`). If the variable is split with `var_table_index`, `type` goes next to `value`. The interpretation of a type is agent specific. It is recommended to include the dynamic type rather than a static type of an object.',
        }),
      ),
      value: t.Optional(t.String({ description: 'Simple value of the variable.' })),
      varTableIndex: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Reference to a variable in the shared variable table. More than one variable can reference the same variable in the table. The `var_table_index` field is an index into `variable_table` in Breakpoint.',
        }),
      ),
    },
    {
      description:
        'Represents a variable or an argument possibly of a compound object type. Note how the following variables are represented: 1) A simple variable: int x = 5 { name: "x", value: "5", type: "int" } // Captured variable 2) A compound object: struct T { int m1; int m2; }; T x = { 3, 7 }; { // Captured variable name: "x", type: "T", members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } 3) A pointer where the pointee was captured: T x = { 3, 7 }; T* p = &x; { // Captured variable name: "p", type: "T*", value: "0x00500500", members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } 4) A pointer where the pointee was not captured: T* p = new T; { // Captured variable name: "p", type: "T*", value: "0x00400400" status { is_error: true, description { format: "unavailable" } } } The status should describe the reason for the missing value, such as ``, ``, ``. Note that a null pointer should not have members. 5) An unnamed value: int* p = new int(7); { // Captured variable name: "p", value: "0x00500500", type: "int*", members { value: "7", type: "int" } } 6) An unnamed pointer where the pointee was not captured: int* p = new int(7); int** pp = &p; { // Captured variable name: "pp", value: "0x00500500", type: "int**", members { value: "0x00400400", type: "int*" status { is_error: true, description: { format: "unavailable" } } } } } To optimize computation, memory and network traffic, variables that repeat in the output multiple times can be stored once in a shared variable table and be referenced using the `var_table_index` field. The variables stored in the shared table are nameless and are essentially a partition of the complete variable. To reconstruct the complete variable, merge the referencing variable with the referenced variable. When using the shared variable table, the following variables: T x = { 3, 7 }; T* p = &x; T& r = x; { name: "x", var_table_index: 3, type: "T" } // Captured variables { name: "p", value "0x00500500", type="T*", var_table_index: 3 } { name: "r", type="T&", var_table_index: 3 } { // Shared variable table entry #3: members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } Note that the pointer address is stored with the referencing variable and not with the referenced variable. This allows the referenced variable to be shared between pointers and references. The type field is optional. The debugger agent may or may not support it.',
    },
  ),
)

export const SourceLocationSchema = t.Object(
  {
    column: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Column within a line. The first column in a line as the value `1`. Agents that do not support setting breakpoints on specific columns ignore this field.',
      }),
    ),
    line: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Line inside the file. The first line in the file has the value `1`.',
      }),
    ),
    path: t.Optional(
      t.String({
        description: 'Path to the source file within the source context of the target binary.',
      }),
    ),
  },
  { description: 'Represents a location in the source code.' },
)

export const StackFrameSchema = t.Object(
  {
    arguments: t.Optional(
      t.Array(VariableSchema, {
        description:
          'Set of arguments passed to this function. Note that this might not be populated for all stack frames.',
      }),
    ),
    function: t.Optional(t.String({ description: 'Demangled function name at the call site.' })),
    locals: t.Optional(
      t.Array(VariableSchema, {
        description:
          'Set of local variables at the stack frame location. Note that this might not be populated for all stack frames.',
      }),
    ),
    location: t.Optional(SourceLocationSchema),
  },
  { description: 'Represents a stack frame context.' },
)

export const BreakpointSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['CAPTURE', 'LOG'], {
        description:
          'Action that the agent should perform when the code at the breakpoint location is hit.',
        default: undefined,
      }),
    ),
    canaryExpireTime: t.Optional(
      t.String({
        description:
          'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
      }),
    ),
    condition: t.Optional(
      t.String({
        description:
          'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description: 'Time this breakpoint was created by the server in seconds resolution.',
      }),
    ),
    evaluatedExpressions: t.Optional(
      t.Array(VariableSchema, {
        description:
          'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
      }),
    ),
    expressions: t.Optional(
      t.Array(t.String(), {
        description:
          'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
      }),
    ),
    finalTime: t.Optional(
      t.String({
        description:
          'Time this breakpoint was finalized as seen by the server in seconds resolution.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'Breakpoint identifier, unique in the scope of the debuggee.' }),
    ),
    isFinalState: t.Optional(
      t.Boolean({
        description:
          'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
      }),
    ),
    location: t.Optional(SourceLocationSchema),
    logLevel: t.Optional(
      t.UnionEnum(['INFO', 'WARNING', 'ERROR'], {
        description: 'Indicates the severity of the log. Only relevant when action is `LOG`.',
        default: undefined,
      }),
    ),
    logMessageFormat: t.Optional(
      t.String({
        description:
          'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
      }),
    ),
    stackFrames: t.Optional(
      t.Array(StackFrameSchema, {
        description:
          'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'STATE_CANARY_PENDING_AGENTS',
          'STATE_CANARY_ACTIVE',
          'STATE_ROLLING_TO_ALL',
          'STATE_IS_FINAL',
        ],
        { description: 'The current state of the breakpoint.', default: undefined },
      ),
    ),
    status: t.Optional(StatusMessageSchema),
    userEmail: t.Optional(
      t.String({ description: 'E-mail address of the user that created this breakpoint' }),
    ),
    variableTable: t.Optional(
      t.Array(VariableSchema, {
        description:
          'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
      }),
    ),
  },
  {
    description:
      '------------------------------------------------------------------------------ ## Breakpoint (the resource) Represents the breakpoint specification, status and results.',
  },
)

export const ProjectRepoIdSchema = t.Object(
  {
    projectId: t.Optional(t.String({ description: 'The ID of the project.' })),
    repoName: t.Optional(
      t.String({ description: 'The name of the repo. Leave empty for the default repo.' }),
    ),
  },
  {
    description:
      'Selects a repo using a Google Cloud Platform project ID (e.g. winged-cargo-31) and a repo name within that project.',
  },
)

export const RepoIdSchema = t.Object(
  {
    projectRepoId: t.Optional(ProjectRepoIdSchema),
    uid: t.Optional(t.String({ description: 'A server-assigned, globally unique identifier.' })),
  },
  { description: 'A unique identifier for a cloud repo.' },
)

export const CloudRepoSourceContextSchema = t.Object(
  {
    aliasContext: t.Optional(AliasContextSchema),
    aliasName: t.Optional(t.String({ description: 'The name of an alias (branch, tag, etc.).' })),
    repoId: t.Optional(RepoIdSchema),
    revisionId: t.Optional(t.String({ description: 'A revision ID.' })),
  },
  {
    description:
      'A CloudRepoSourceContext denotes a particular revision in a cloud repo (a repo hosted by the Google Cloud Platform).',
  },
)

export const CloudWorkspaceIdSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          "The unique name of the workspace within the repo. This is the name chosen by the client in the Source API's CreateWorkspace method.",
      }),
    ),
    repoId: t.Optional(RepoIdSchema),
  },
  {
    description:
      'A CloudWorkspaceId is a unique identifier for a cloud workspace. A cloud workspace is a place associated with a repo where modified files can be stored before they are committed.',
  },
)

export const CloudWorkspaceSourceContextSchema = t.Object(
  {
    snapshotId: t.Optional(
      t.String({
        description:
          'The ID of the snapshot. An empty snapshot_id refers to the most recent snapshot.',
      }),
    ),
    workspaceId: t.Optional(CloudWorkspaceIdSchema),
  },
  { description: 'A CloudWorkspaceSourceContext denotes a workspace at a particular snapshot.' },
)

export const GerritSourceContextSchema = t.Object(
  {
    aliasContext: t.Optional(AliasContextSchema),
    aliasName: t.Optional(t.String({ description: 'The name of an alias (branch, tag, etc.).' })),
    gerritProject: t.Optional(
      t.String({
        description:
          'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is hostURI/project.',
      }),
    ),
    hostUri: t.Optional(t.String({ description: 'The URI of a running Gerrit instance.' })),
    revisionId: t.Optional(t.String({ description: 'A revision (commit) ID.' })),
  },
  { description: 'A SourceContext referring to a Gerrit project.' },
)

export const GitSourceContextSchema = t.Object(
  {
    revisionId: t.Optional(t.String({ description: 'Git commit hash. required.' })),
    url: t.Optional(t.String({ description: 'Git repository URL.' })),
  },
  {
    description:
      'A GitSourceContext denotes a particular revision in a third party Git repository (e.g. GitHub).',
  },
)

export const SourceContextSchema = t.Object(
  {
    cloudRepo: t.Optional(CloudRepoSourceContextSchema),
    cloudWorkspace: t.Optional(CloudWorkspaceSourceContextSchema),
    gerrit: t.Optional(GerritSourceContextSchema),
    git: t.Optional(GitSourceContextSchema),
  },
  {
    description:
      'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
  },
)

export const ExtendedSourceContextSchema = t.Object(
  {
    context: t.Optional(SourceContextSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels with user defined metadata.' }),
    ),
  },
  {
    description:
      'An ExtendedSourceContext is a SourceContext combined with additional details describing the context.',
  },
)

export const DebuggeeSchema = t.Object(
  {
    agentVersion: t.Optional(
      t.String({
        description:
          'Version ID of the agent. Schema: `domain/language-platform/vmajor.minor` (for example `google.com/java-gcp/v1.1`).',
      }),
    ),
    canaryMode: t.Optional(
      t.UnionEnum(
        [
          'CANARY_MODE_UNSPECIFIED',
          'CANARY_MODE_ALWAYS_ENABLED',
          'CANARY_MODE_ALWAYS_DISABLED',
          'CANARY_MODE_DEFAULT_ENABLED',
          'CANARY_MODE_DEFAULT_DISABLED',
        ],
        {
          description: 'Used when setting breakpoint canary for this debuggee.',
          default: undefined,
        },
      ),
    ),
    description: t.Optional(
      t.String({
        description:
          'Human readable description of the debuggee. Including a human-readable project name, environment name and version information is recommended.',
      }),
    ),
    extSourceContexts: t.Optional(
      t.Array(ExtendedSourceContextSchema, {
        description:
          'References to the locations and revisions of the source code used in the deployed application.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'Unique identifier for the debuggee generated by the controller service.',
      }),
    ),
    isDisabled: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, indicates that the agent should disable itself and detach from the debuggee.',
      }),
    ),
    isInactive: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, indicates that Controller service does not detect any activity from the debuggee agents and the application is possibly stopped.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A set of custom debuggee properties, populated by the agent, to be displayed to the user.',
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          'Project the debuggee is associated with. Use project number or id when registering a Google Cloud Platform project.',
      }),
    ),
    sourceContexts: t.Optional(
      t.Array(SourceContextSchema, {
        description:
          'References to the locations and revisions of the source code used in the deployed application.',
      }),
    ),
    status: t.Optional(StatusMessageSchema),
    uniquifier: t.Optional(
      t.String({
        description:
          'Uniquifier to further distinguish the application. It is possible that different applications might have identical values in the debuggee message, thus, incorrectly identified as a single application by the Controller service. This field adds salt to further distinguish the application. Agents should consider seeding this field with value that identifies the code, binary, configuration and environment.',
      }),
    ),
  },
  {
    description:
      'Represents the debugged application. The application may include one or more replicated processes executing the same code. Each of these processes is attached with a debugger agent, carrying out the debugging commands. Agents attached to the same debuggee identify themselves as such by using exactly the same Debuggee message value when registering.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GetBreakpointResponseSchema = t.Object(
  { breakpoint: t.Optional(BreakpointSchema) },
  { description: 'Response for getting breakpoint information.' },
)

export const ListActiveBreakpointsResponseSchema = t.Object(
  {
    breakpoints: t.Optional(
      t.Array(BreakpointSchema, {
        description:
          'List of all active breakpoints. The fields `id` and `location` are guaranteed to be set on each breakpoint.',
      }),
    ),
    nextWaitToken: t.Optional(
      t.String({
        description:
          'A token that can be used in the next method call to block until the list of breakpoints changes.',
      }),
    ),
    waitExpired: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, indicates that there is no change to the list of active breakpoints and the server-selected timeout has expired. The `breakpoints` field would be empty and should be ignored.',
      }),
    ),
  },
  { description: 'Response for listing active breakpoints.' },
)

export const ListBreakpointsResponseSchema = t.Object(
  {
    breakpoints: t.Optional(
      t.Array(BreakpointSchema, {
        description:
          'List of breakpoints matching the request. The fields `id` and `location` are guaranteed to be set on each breakpoint. The fields: `stack_frames`, `evaluated_expressions` and `variable_table` are cleared on each breakpoint regardless of its status.',
      }),
    ),
    nextWaitToken: t.Optional(
      t.String({
        description:
          'A wait token that can be used in the next call to `list` (REST) or `ListBreakpoints` (RPC) to block until the list of breakpoints has changes.',
      }),
    ),
  },
  { description: 'Response for listing breakpoints.' },
)

export const ListDebuggeesResponseSchema = t.Object(
  {
    debuggees: t.Optional(
      t.Array(DebuggeeSchema, {
        description:
          'List of debuggees accessible to the calling user. The fields `debuggee.id` and `description` are guaranteed to be set. The `description` field is a human readable field provided by agents and can be displayed to users.',
      }),
    ),
  },
  { description: 'Response for listing debuggees.' },
)

export const RegisterDebuggeeRequestSchema = t.Object(
  { debuggee: t.Optional(DebuggeeSchema) },
  { description: 'Request to register a debuggee.' },
)

export const RegisterDebuggeeResponseSchema = t.Object(
  {
    agentId: t.Optional(
      t.String({
        description:
          'A unique ID generated for the agent. Each RegisterDebuggee request will generate a new agent ID.',
      }),
    ),
    debuggee: t.Optional(DebuggeeSchema),
  },
  { description: 'Response for registering a debuggee.' },
)

export const SetBreakpointResponseSchema = t.Object(
  { breakpoint: t.Optional(BreakpointSchema) },
  { description: 'Response for setting a breakpoint.' },
)

export const UpdateActiveBreakpointRequestSchema = t.Object(
  { breakpoint: t.Optional(BreakpointSchema) },
  { description: 'Request to update an active breakpoint.' },
)

export const UpdateActiveBreakpointResponseSchema = t.Object(
  {},
  {
    description:
      'Response for updating an active breakpoint. The message is defined to allow future extensions.',
  },
)
