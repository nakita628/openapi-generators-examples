import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AliasContextSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANY'),
          Type.Literal('FIXED'),
          Type.Literal('MOVABLE'),
          Type.Literal('OTHER'),
        ],
        { description: 'The alias kind.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The alias name.' })),
  },
  { ref: 'AliasContext', description: 'An alias to a repo revision.' },
)

export type AliasContext = Static<typeof AliasContextSchema>

export const FormatMessageSchema = Type.Object(
  {
    format: Type.Optional(
      Type.String({
        description:
          "Format template for the message. The `format` uses placeholders `$0`, `$1`, etc. to reference parameters. `$$` can be used to denote the `$` character. Examples: * `Failed to load '$0' which helps debug $1 the first time it is loaded. Again, $0 is very important.` * `Please pay $$10 to use $0 instead of $1.`",
      }),
    ),
    parameters: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional parameters to be embedded into the message.',
      }),
    ),
  },
  { ref: 'FormatMessage', description: 'Represents a message with parameters.' },
)

export type FormatMessage = Static<typeof FormatMessageSchema>

export const StatusMessageSchema = Type.Object(
  {
    description: Type.Optional(FormatMessageSchema),
    isError: Type.Optional(
      Type.Boolean({ description: 'Distinguishes errors from informational messages.' }),
    ),
    refersTo: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('BREAKPOINT_SOURCE_LOCATION'),
          Type.Literal('BREAKPOINT_CONDITION'),
          Type.Literal('BREAKPOINT_EXPRESSION'),
          Type.Literal('BREAKPOINT_AGE'),
          Type.Literal('BREAKPOINT_CANARY_FAILED'),
          Type.Literal('VARIABLE_NAME'),
          Type.Literal('VARIABLE_VALUE'),
        ],
        { description: 'Reference to which the message applies.' },
      ),
    ),
  },
  {
    ref: 'StatusMessage',
    description:
      'Represents a contextual status message. The message can indicate an error or informational status, and refer to specific parts of the containing object. For example, the `Breakpoint.status` field can indicate an error referring to the `BREAKPOINT_SOURCE_LOCATION` with the message `Location not found`.',
  },
)

export type StatusMessage = Static<typeof StatusMessageSchema>

export const VariableSchema = Type.Cyclic(
  {
    VariableSchema: Type.Object(
      {
        members: Type.Optional(
          Type.Array(Type.Ref('VariableSchema'), {
            description: 'Members contained or pointed to by the variable.',
          }),
        ),
        name: Type.Optional(Type.String({ description: 'Name of the variable, if any.' })),
        status: Type.Optional(StatusMessageSchema),
        type: Type.Optional(
          Type.String({
            description:
              'Variable type (e.g. `MyClass`). If the variable is split with `var_table_index`, `type` goes next to `value`. The interpretation of a type is agent specific. It is recommended to include the dynamic type rather than a static type of an object.',
          }),
        ),
        value: Type.Optional(Type.String({ description: 'Simple value of the variable.' })),
        varTableIndex: Type.Optional(
          Type.Integer({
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
  },
  'VariableSchema',
  { ref: 'Variable' },
)

export type Variable = Static<typeof VariableSchema>

export const SourceLocationSchema = Type.Object(
  {
    column: Type.Optional(
      Type.Integer({
        description:
          'Column within a line. The first column in a line as the value `1`. Agents that do not support setting breakpoints on specific columns ignore this field.',
      }),
    ),
    line: Type.Optional(
      Type.Integer({
        description: 'Line inside the file. The first line in the file has the value `1`.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'Path to the source file within the source context of the target binary.',
      }),
    ),
  },
  { ref: 'SourceLocation', description: 'Represents a location in the source code.' },
)

export type SourceLocation = Static<typeof SourceLocationSchema>

export const StackFrameSchema = Type.Object(
  {
    arguments: Type.Optional(
      Type.Array(VariableSchema, {
        description:
          'Set of arguments passed to this function. Note that this might not be populated for all stack frames.',
      }),
    ),
    function: Type.Optional(
      Type.String({ description: 'Demangled function name at the call site.' }),
    ),
    locals: Type.Optional(
      Type.Array(VariableSchema, {
        description:
          'Set of local variables at the stack frame location. Note that this might not be populated for all stack frames.',
      }),
    ),
    location: Type.Optional(SourceLocationSchema),
  },
  { ref: 'StackFrame', description: 'Represents a stack frame context.' },
)

export type StackFrame = Static<typeof StackFrameSchema>

export const BreakpointSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([Type.Literal('CAPTURE'), Type.Literal('LOG')], {
        description:
          'Action that the agent should perform when the code at the breakpoint location is hit.',
      }),
    ),
    canaryExpireTime: Type.Optional(
      Type.String({
        description:
          'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
      }),
    ),
    condition: Type.Optional(
      Type.String({
        description:
          'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Time this breakpoint was created by the server in seconds resolution.',
      }),
    ),
    evaluatedExpressions: Type.Optional(
      Type.Array(VariableSchema, {
        description:
          'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
      }),
    ),
    expressions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
      }),
    ),
    finalTime: Type.Optional(
      Type.String({
        description:
          'Time this breakpoint was finalized as seen by the server in seconds resolution.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Breakpoint identifier, unique in the scope of the debuggee.' }),
    ),
    isFinalState: Type.Optional(
      Type.Boolean({
        description:
          'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
      }),
    ),
    location: Type.Optional(SourceLocationSchema),
    logLevel: Type.Optional(
      Type.Union([Type.Literal('INFO'), Type.Literal('WARNING'), Type.Literal('ERROR')], {
        description: 'Indicates the severity of the log. Only relevant when action is `LOG`.',
      }),
    ),
    logMessageFormat: Type.Optional(
      Type.String({
        description:
          'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
      }),
    ),
    stackFrames: Type.Optional(
      Type.Array(StackFrameSchema, {
        description:
          'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STATE_CANARY_PENDING_AGENTS'),
          Type.Literal('STATE_CANARY_ACTIVE'),
          Type.Literal('STATE_ROLLING_TO_ALL'),
          Type.Literal('STATE_IS_FINAL'),
        ],
        { description: 'The current state of the breakpoint.' },
      ),
    ),
    status: Type.Optional(StatusMessageSchema),
    userEmail: Type.Optional(
      Type.String({ description: 'E-mail address of the user that created this breakpoint' }),
    ),
    variableTable: Type.Optional(
      Type.Array(VariableSchema, {
        description:
          'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
      }),
    ),
  },
  {
    ref: 'Breakpoint',
    description:
      '------------------------------------------------------------------------------ ## Breakpoint (the resource) Represents the breakpoint specification, status and results.',
  },
)

export type Breakpoint = Static<typeof BreakpointSchema>

export const ProjectRepoIdSchema = Type.Object(
  {
    projectId: Type.Optional(Type.String({ description: 'The ID of the project.' })),
    repoName: Type.Optional(
      Type.String({ description: 'The name of the repo. Leave empty for the default repo.' }),
    ),
  },
  {
    ref: 'ProjectRepoId',
    description:
      'Selects a repo using a Google Cloud Platform project ID (e.g. winged-cargo-31) and a repo name within that project.',
  },
)

export type ProjectRepoId = Static<typeof ProjectRepoIdSchema>

export const RepoIdSchema = Type.Object(
  {
    projectRepoId: Type.Optional(ProjectRepoIdSchema),
    uid: Type.Optional(
      Type.String({ description: 'A server-assigned, globally unique identifier.' }),
    ),
  },
  { ref: 'RepoId', description: 'A unique identifier for a cloud repo.' },
)

export type RepoId = Static<typeof RepoIdSchema>

export const CloudRepoSourceContextSchema = Type.Object(
  {
    aliasContext: Type.Optional(AliasContextSchema),
    aliasName: Type.Optional(
      Type.String({ description: 'The name of an alias (branch, tag, etc.).' }),
    ),
    repoId: Type.Optional(RepoIdSchema),
    revisionId: Type.Optional(Type.String({ description: 'A revision ID.' })),
  },
  {
    ref: 'CloudRepoSourceContext',
    description:
      'A CloudRepoSourceContext denotes a particular revision in a cloud repo (a repo hosted by the Google Cloud Platform).',
  },
)

export type CloudRepoSourceContext = Static<typeof CloudRepoSourceContextSchema>

export const CloudWorkspaceIdSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "The unique name of the workspace within the repo. This is the name chosen by the client in the Source API's CreateWorkspace method.",
      }),
    ),
    repoId: Type.Optional(RepoIdSchema),
  },
  {
    ref: 'CloudWorkspaceId',
    description:
      'A CloudWorkspaceId is a unique identifier for a cloud workspace. A cloud workspace is a place associated with a repo where modified files can be stored before they are committed.',
  },
)

export type CloudWorkspaceId = Static<typeof CloudWorkspaceIdSchema>

export const CloudWorkspaceSourceContextSchema = Type.Object(
  {
    snapshotId: Type.Optional(
      Type.String({
        description:
          'The ID of the snapshot. An empty snapshot_id refers to the most recent snapshot.',
      }),
    ),
    workspaceId: Type.Optional(CloudWorkspaceIdSchema),
  },
  {
    ref: 'CloudWorkspaceSourceContext',
    description: 'A CloudWorkspaceSourceContext denotes a workspace at a particular snapshot.',
  },
)

export type CloudWorkspaceSourceContext = Static<typeof CloudWorkspaceSourceContextSchema>

export const GerritSourceContextSchema = Type.Object(
  {
    aliasContext: Type.Optional(AliasContextSchema),
    aliasName: Type.Optional(
      Type.String({ description: 'The name of an alias (branch, tag, etc.).' }),
    ),
    gerritProject: Type.Optional(
      Type.String({
        description:
          'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is hostURI/project.',
      }),
    ),
    hostUri: Type.Optional(Type.String({ description: 'The URI of a running Gerrit instance.' })),
    revisionId: Type.Optional(Type.String({ description: 'A revision (commit) ID.' })),
  },
  { ref: 'GerritSourceContext', description: 'A SourceContext referring to a Gerrit project.' },
)

export type GerritSourceContext = Static<typeof GerritSourceContextSchema>

export const GitSourceContextSchema = Type.Object(
  {
    revisionId: Type.Optional(Type.String({ description: 'Git commit hash. required.' })),
    url: Type.Optional(Type.String({ description: 'Git repository URL.' })),
  },
  {
    ref: 'GitSourceContext',
    description:
      'A GitSourceContext denotes a particular revision in a third party Git repository (e.g. GitHub).',
  },
)

export type GitSourceContext = Static<typeof GitSourceContextSchema>

export const SourceContextSchema = Type.Object(
  {
    cloudRepo: Type.Optional(CloudRepoSourceContextSchema),
    cloudWorkspace: Type.Optional(CloudWorkspaceSourceContextSchema),
    gerrit: Type.Optional(GerritSourceContextSchema),
    git: Type.Optional(GitSourceContextSchema),
  },
  {
    ref: 'SourceContext',
    description:
      'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
  },
)

export type SourceContext = Static<typeof SourceContextSchema>

export const ExtendedSourceContextSchema = Type.Object(
  {
    context: Type.Optional(SourceContextSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Labels with user defined metadata.',
      }),
    ),
  },
  {
    ref: 'ExtendedSourceContext',
    description:
      'An ExtendedSourceContext is a SourceContext combined with additional details describing the context.',
  },
)

export type ExtendedSourceContext = Static<typeof ExtendedSourceContextSchema>

export const DebuggeeSchema = Type.Object(
  {
    agentVersion: Type.Optional(
      Type.String({
        description:
          'Version ID of the agent. Schema: `domain/language-platform/vmajor.minor` (for example `google.com/java-gcp/v1.1`).',
      }),
    ),
    canaryMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('CANARY_MODE_UNSPECIFIED'),
          Type.Literal('CANARY_MODE_ALWAYS_ENABLED'),
          Type.Literal('CANARY_MODE_ALWAYS_DISABLED'),
          Type.Literal('CANARY_MODE_DEFAULT_ENABLED'),
          Type.Literal('CANARY_MODE_DEFAULT_DISABLED'),
        ],
        { description: 'Used when setting breakpoint canary for this debuggee.' },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Human readable description of the debuggee. Including a human-readable project name, environment name and version information is recommended.',
      }),
    ),
    extSourceContexts: Type.Optional(
      Type.Array(ExtendedSourceContextSchema, {
        description:
          'References to the locations and revisions of the source code used in the deployed application.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the debuggee generated by the controller service.',
      }),
    ),
    isDisabled: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, indicates that the agent should disable itself and detach from the debuggee.',
      }),
    ),
    isInactive: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, indicates that Controller service does not detect any activity from the debuggee agents and the application is possibly stopped.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A set of custom debuggee properties, populated by the agent, to be displayed to the user.',
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          'Project the debuggee is associated with. Use project number or id when registering a Google Cloud Platform project.',
      }),
    ),
    sourceContexts: Type.Optional(
      Type.Array(SourceContextSchema, {
        description:
          'References to the locations and revisions of the source code used in the deployed application.',
      }),
    ),
    status: Type.Optional(StatusMessageSchema),
    uniquifier: Type.Optional(
      Type.String({
        description:
          'Uniquifier to further distinguish the application. It is possible that different applications might have identical values in the debuggee message, thus, incorrectly identified as a single application by the Controller service. This field adds salt to further distinguish the application. Agents should consider seeding this field with value that identifies the code, binary, configuration and environment.',
      }),
    ),
  },
  {
    ref: 'Debuggee',
    description:
      'Represents the debugged application. The application may include one or more replicated processes executing the same code. Each of these processes is attached with a debugger agent, carrying out the debugging commands. Agents attached to the same debuggee identify themselves as such by using exactly the same Debuggee message value when registering.',
  },
)

export type Debuggee = Static<typeof DebuggeeSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GetBreakpointResponseSchema = Type.Object(
  { breakpoint: Type.Optional(BreakpointSchema) },
  { ref: 'GetBreakpointResponse', description: 'Response for getting breakpoint information.' },
)

export type GetBreakpointResponse = Static<typeof GetBreakpointResponseSchema>

export const ListActiveBreakpointsResponseSchema = Type.Object(
  {
    breakpoints: Type.Optional(
      Type.Array(BreakpointSchema, {
        description:
          'List of all active breakpoints. The fields `id` and `location` are guaranteed to be set on each breakpoint.',
      }),
    ),
    nextWaitToken: Type.Optional(
      Type.String({
        description:
          'A token that can be used in the next method call to block until the list of breakpoints changes.',
      }),
    ),
    waitExpired: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, indicates that there is no change to the list of active breakpoints and the server-selected timeout has expired. The `breakpoints` field would be empty and should be ignored.',
      }),
    ),
  },
  { ref: 'ListActiveBreakpointsResponse', description: 'Response for listing active breakpoints.' },
)

export type ListActiveBreakpointsResponse = Static<typeof ListActiveBreakpointsResponseSchema>

export const ListBreakpointsResponseSchema = Type.Object(
  {
    breakpoints: Type.Optional(
      Type.Array(BreakpointSchema, {
        description:
          'List of breakpoints matching the request. The fields `id` and `location` are guaranteed to be set on each breakpoint. The fields: `stack_frames`, `evaluated_expressions` and `variable_table` are cleared on each breakpoint regardless of its status.',
      }),
    ),
    nextWaitToken: Type.Optional(
      Type.String({
        description:
          'A wait token that can be used in the next call to `list` (REST) or `ListBreakpoints` (RPC) to block until the list of breakpoints has changes.',
      }),
    ),
  },
  { ref: 'ListBreakpointsResponse', description: 'Response for listing breakpoints.' },
)

export type ListBreakpointsResponse = Static<typeof ListBreakpointsResponseSchema>

export const ListDebuggeesResponseSchema = Type.Object(
  {
    debuggees: Type.Optional(
      Type.Array(DebuggeeSchema, {
        description:
          'List of debuggees accessible to the calling user. The fields `debuggee.id` and `description` are guaranteed to be set. The `description` field is a human readable field provided by agents and can be displayed to users.',
      }),
    ),
  },
  { ref: 'ListDebuggeesResponse', description: 'Response for listing debuggees.' },
)

export type ListDebuggeesResponse = Static<typeof ListDebuggeesResponseSchema>

export const RegisterDebuggeeRequestSchema = Type.Object(
  { debuggee: Type.Optional(DebuggeeSchema) },
  { ref: 'RegisterDebuggeeRequest', description: 'Request to register a debuggee.' },
)

export type RegisterDebuggeeRequest = Static<typeof RegisterDebuggeeRequestSchema>

export const RegisterDebuggeeResponseSchema = Type.Object(
  {
    agentId: Type.Optional(
      Type.String({
        description:
          'A unique ID generated for the agent. Each RegisterDebuggee request will generate a new agent ID.',
      }),
    ),
    debuggee: Type.Optional(DebuggeeSchema),
  },
  { ref: 'RegisterDebuggeeResponse', description: 'Response for registering a debuggee.' },
)

export type RegisterDebuggeeResponse = Static<typeof RegisterDebuggeeResponseSchema>

export const SetBreakpointResponseSchema = Type.Object(
  { breakpoint: Type.Optional(BreakpointSchema) },
  { ref: 'SetBreakpointResponse', description: 'Response for setting a breakpoint.' },
)

export type SetBreakpointResponse = Static<typeof SetBreakpointResponseSchema>

export const UpdateActiveBreakpointRequestSchema = Type.Object(
  { breakpoint: Type.Optional(BreakpointSchema) },
  { ref: 'UpdateActiveBreakpointRequest', description: 'Request to update an active breakpoint.' },
)

export type UpdateActiveBreakpointRequest = Static<typeof UpdateActiveBreakpointRequestSchema>

export const UpdateActiveBreakpointResponseSchema = Type.Object(
  {},
  {
    ref: 'UpdateActiveBreakpointResponse',
    description:
      'Response for updating an active breakpoint. The message is defined to allow future extensions.',
  },
)

export type UpdateActiveBreakpointResponse = Static<typeof UpdateActiveBreakpointResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
