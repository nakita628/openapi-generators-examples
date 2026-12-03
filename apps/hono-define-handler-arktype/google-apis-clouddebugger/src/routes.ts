import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AliasContextSchema = type({
  'kind?': type("'ANY' | 'FIXED' | 'MOVABLE' | 'OTHER'").describe('The alias kind.'),
  'name?': type('string').describe('The alias name.'),
}).describe('An alias to a repo revision.')

export type AliasContext = typeof AliasContextSchema.infer

export const FormatMessageSchema = type({
  'format?': type('string').describe(
    "Format template for the message. The `format` uses placeholders `$0`, `$1`, etc. to reference parameters. `$$` can be used to denote the `$` character. Examples: * `Failed to load '$0' which helps debug $1 the first time it is loaded. Again, $0 is very important.` * `Please pay $$10 to use $0 instead of $1.`",
  ),
  'parameters?': type('string[]').describe('Optional parameters to be embedded into the message.'),
}).describe('Represents a message with parameters.')

export type FormatMessage = typeof FormatMessageSchema.infer

export const StatusMessageSchema = type({
  'description?': FormatMessageSchema.describe('Status message text.'),
  'isError?': type('boolean').describe('Distinguishes errors from informational messages.'),
  'refersTo?': type(
    "'UNSPECIFIED' | 'BREAKPOINT_SOURCE_LOCATION' | 'BREAKPOINT_CONDITION' | 'BREAKPOINT_EXPRESSION' | 'BREAKPOINT_AGE' | 'BREAKPOINT_CANARY_FAILED' | 'VARIABLE_NAME' | 'VARIABLE_VALUE'",
  ).describe('Reference to which the message applies.'),
}).describe(
  'Represents a contextual status message. The message can indicate an error or informational status, and refer to specific parts of the containing object. For example, the `Breakpoint.status` field can indicate an error referring to the `BREAKPOINT_SOURCE_LOCATION` with the message `Location not found`.',
)

export type StatusMessage = typeof StatusMessageSchema.infer

export const VariableSchema = scope({
  StatusMessageSchema: StatusMessageSchema,
  VariableSchema: [
    {
      'members?': ['VariableSchema[]', '@', 'Members contained or pointed to by the variable.'],
      'name?': ['string', '@', 'Name of the variable, if any.'],
      'status?': [
        'StatusMessageSchema',
        '@',
        'Status associated with the variable. This field will usually stay unset. A status of a single variable only applies to that variable or expression. The rest of breakpoint data still remains valid. Variables might be reported in error state even when breakpoint is not in final state. The message may refer to variable name with `refers_to` set to `VARIABLE_NAME`. Alternatively `refers_to` will be set to `VARIABLE_VALUE`. In either case variable value and members will be unset. Example of error message applied to name: `Invalid expression syntax`. Example of information message applied to value: `Not captured`. Examples of error message applied to value: * `Malformed string`, * `Field f not found in class C` * `Null pointer dereference`',
      ],
      'type?': [
        'string',
        '@',
        'Variable type (e.g. `MyClass`). If the variable is split with `var_table_index`, `type` goes next to `value`. The interpretation of a type is agent specific. It is recommended to include the dynamic type rather than a static type of an object.',
      ],
      'value?': ['string', '@', 'Simple value of the variable.'],
      'varTableIndex?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Reference to a variable in the shared variable table. More than one variable can reference the same variable in the table. The `var_table_index` field is an index into `variable_table` in Breakpoint.',
      ],
    },
    '@',
    'Represents a variable or an argument possibly of a compound object type. Note how the following variables are represented: 1) A simple variable: int x = 5 { name: "x", value: "5", type: "int" } // Captured variable 2) A compound object: struct T { int m1; int m2; }; T x = { 3, 7 }; { // Captured variable name: "x", type: "T", members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } 3) A pointer where the pointee was captured: T x = { 3, 7 }; T* p = &x; { // Captured variable name: "p", type: "T*", value: "0x00500500", members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } 4) A pointer where the pointee was not captured: T* p = new T; { // Captured variable name: "p", type: "T*", value: "0x00400400" status { is_error: true, description { format: "unavailable" } } } The status should describe the reason for the missing value, such as ``, ``, ``. Note that a null pointer should not have members. 5) An unnamed value: int* p = new int(7); { // Captured variable name: "p", value: "0x00500500", type: "int*", members { value: "7", type: "int" } } 6) An unnamed pointer where the pointee was not captured: int* p = new int(7); int** pp = &p; { // Captured variable name: "pp", value: "0x00500500", type: "int**", members { value: "0x00400400", type: "int*" status { is_error: true, description: { format: "unavailable" } } } } } To optimize computation, memory and network traffic, variables that repeat in the output multiple times can be stored once in a shared variable table and be referenced using the `var_table_index` field. The variables stored in the shared table are nameless and are essentially a partition of the complete variable. To reconstruct the complete variable, merge the referencing variable with the referenced variable. When using the shared variable table, the following variables: T x = { 3, 7 }; T* p = &x; T& r = x; { name: "x", var_table_index: 3, type: "T" } // Captured variables { name: "p", value "0x00500500", type="T*", var_table_index: 3 } { name: "r", type="T&", var_table_index: 3 } { // Shared variable table entry #3: members { name: "m1", value: "3", type: "int" }, members { name: "m2", value: "7", type: "int" } } Note that the pointer address is stored with the referencing variable and not with the referenced variable. This allows the referenced variable to be shared between pointers and references. The type field is optional. The debugger agent may or may not support it.',
  ],
}).export().VariableSchema

export type Variable = typeof VariableSchema.infer

export const SourceLocationSchema = type({
  'column?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Column within a line. The first column in a line as the value `1`. Agents that do not support setting breakpoints on specific columns ignore this field.',
  ),
  'line?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Line inside the file. The first line in the file has the value `1`.',
  ),
  'path?': type('string').describe(
    'Path to the source file within the source context of the target binary.',
  ),
}).describe('Represents a location in the source code.')

export type SourceLocation = typeof SourceLocationSchema.infer

export const StackFrameSchema = type({
  'arguments?': type(VariableSchema)
    .array()
    .describe(
      'Set of arguments passed to this function. Note that this might not be populated for all stack frames.',
    ),
  'function?': type('string').describe('Demangled function name at the call site.'),
  'locals?': type(VariableSchema)
    .array()
    .describe(
      'Set of local variables at the stack frame location. Note that this might not be populated for all stack frames.',
    ),
  'location?': SourceLocationSchema.describe('Source location of the call site.'),
}).describe('Represents a stack frame context.')

export type StackFrame = typeof StackFrameSchema.infer

export const BreakpointSchema = type({
  'action?': type("'CAPTURE' | 'LOG'").describe(
    'Action that the agent should perform when the code at the breakpoint location is hit.',
  ),
  'canaryExpireTime?': type('string').describe(
    'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
  ),
  'condition?': type('string').describe(
    'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
  ),
  'createTime?': type('string').describe(
    'Time this breakpoint was created by the server in seconds resolution.',
  ),
  'evaluatedExpressions?': type(VariableSchema)
    .array()
    .describe(
      'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
    ),
  'expressions?': type('string[]').describe(
    'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
  ),
  'finalTime?': type('string').describe(
    'Time this breakpoint was finalized as seen by the server in seconds resolution.',
  ),
  'id?': type('string').describe('Breakpoint identifier, unique in the scope of the debuggee.'),
  'isFinalState?': type('boolean').describe(
    'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
  ),
  'location?': SourceLocationSchema.describe('Breakpoint source location.'),
  'logLevel?': type("'INFO' | 'WARNING' | 'ERROR'").describe(
    'Indicates the severity of the log. Only relevant when action is `LOG`.',
  ),
  'logMessageFormat?': type('string').describe(
    'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
  ),
  'stackFrames?': type(StackFrameSchema)
    .array()
    .describe(
      'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
    ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'STATE_CANARY_PENDING_AGENTS' | 'STATE_CANARY_ACTIVE' | 'STATE_ROLLING_TO_ALL' | 'STATE_IS_FINAL'",
  ).describe('The current state of the breakpoint.'),
  'status?': StatusMessageSchema.describe(
    'Breakpoint status. The status includes an error flag and a human readable message. This field is usually unset. The message can be either informational or an error message. Regardless, clients should always display the text message back to the user. Error status indicates complete failure of the breakpoint. Example (non-final state): `Still loading symbols...` Examples (final state): * `Invalid line number` referring to location * `Field f not found in class C` referring to condition',
  ),
  'userEmail?': type('string').describe('E-mail address of the user that created this breakpoint'),
  'variableTable?': type(VariableSchema)
    .array()
    .describe(
      'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
    ),
}).describe(
  '------------------------------------------------------------------------------ ## Breakpoint (the resource) Represents the breakpoint specification, status and results.',
)

export type Breakpoint = typeof BreakpointSchema.infer

export const ProjectRepoIdSchema = type({
  'projectId?': type('string').describe('The ID of the project.'),
  'repoName?': type('string').describe('The name of the repo. Leave empty for the default repo.'),
}).describe(
  'Selects a repo using a Google Cloud Platform project ID (e.g. winged-cargo-31) and a repo name within that project.',
)

export type ProjectRepoId = typeof ProjectRepoIdSchema.infer

export const RepoIdSchema = type({
  'projectRepoId?': ProjectRepoIdSchema.describe('A combination of a project ID and a repo name.'),
  'uid?': type('string').describe('A server-assigned, globally unique identifier.'),
}).describe('A unique identifier for a cloud repo.')

export type RepoId = typeof RepoIdSchema.infer

export const CloudRepoSourceContextSchema = type({
  'aliasContext?': AliasContextSchema.describe('An alias, which may be a branch or tag.'),
  'aliasName?': type('string').describe('The name of an alias (branch, tag, etc.).'),
  'repoId?': RepoIdSchema.describe('The ID of the repo.'),
  'revisionId?': type('string').describe('A revision ID.'),
}).describe(
  'A CloudRepoSourceContext denotes a particular revision in a cloud repo (a repo hosted by the Google Cloud Platform).',
)

export type CloudRepoSourceContext = typeof CloudRepoSourceContextSchema.infer

export const CloudWorkspaceIdSchema = type({
  'name?': type('string').describe(
    "The unique name of the workspace within the repo. This is the name chosen by the client in the Source API's CreateWorkspace method.",
  ),
  'repoId?': RepoIdSchema.describe('The ID of the repo containing the workspace.'),
}).describe(
  'A CloudWorkspaceId is a unique identifier for a cloud workspace. A cloud workspace is a place associated with a repo where modified files can be stored before they are committed.',
)

export type CloudWorkspaceId = typeof CloudWorkspaceIdSchema.infer

export const CloudWorkspaceSourceContextSchema = type({
  'snapshotId?': type('string').describe(
    'The ID of the snapshot. An empty snapshot_id refers to the most recent snapshot.',
  ),
  'workspaceId?': CloudWorkspaceIdSchema.describe('The ID of the workspace.'),
}).describe('A CloudWorkspaceSourceContext denotes a workspace at a particular snapshot.')

export type CloudWorkspaceSourceContext = typeof CloudWorkspaceSourceContextSchema.infer

export const GerritSourceContextSchema = type({
  'aliasContext?': AliasContextSchema.describe('An alias, which may be a branch or tag.'),
  'aliasName?': type('string').describe('The name of an alias (branch, tag, etc.).'),
  'gerritProject?': type('string').describe(
    'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is hostURI/project.',
  ),
  'hostUri?': type('string').describe('The URI of a running Gerrit instance.'),
  'revisionId?': type('string').describe('A revision (commit) ID.'),
}).describe('A SourceContext referring to a Gerrit project.')

export type GerritSourceContext = typeof GerritSourceContextSchema.infer

export const GitSourceContextSchema = type({
  'revisionId?': type('string').describe('Git commit hash. required.'),
  'url?': type('string').describe('Git repository URL.'),
}).describe(
  'A GitSourceContext denotes a particular revision in a third party Git repository (e.g. GitHub).',
)

export type GitSourceContext = typeof GitSourceContextSchema.infer

export const SourceContextSchema = type({
  'cloudRepo?': CloudRepoSourceContextSchema.describe(
    'A SourceContext referring to a revision in a cloud repo.',
  ),
  'cloudWorkspace?': CloudWorkspaceSourceContextSchema.describe(
    'A SourceContext referring to a snapshot in a cloud workspace.',
  ),
  'gerrit?': GerritSourceContextSchema.describe('A SourceContext referring to a Gerrit project.'),
  'git?': GitSourceContextSchema.describe(
    'A SourceContext referring to any third party Git repo (e.g. GitHub).',
  ),
}).describe(
  'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
)

export type SourceContext = typeof SourceContextSchema.infer

export const ExtendedSourceContextSchema = type({
  'context?': SourceContextSchema.describe('Any source context.'),
  'labels?': type({ '[string]': 'string' }).describe('Labels with user defined metadata.'),
}).describe(
  'An ExtendedSourceContext is a SourceContext combined with additional details describing the context.',
)

export type ExtendedSourceContext = typeof ExtendedSourceContextSchema.infer

export const DebuggeeSchema = type({
  'agentVersion?': type('string').describe(
    'Version ID of the agent. Schema: `domain/language-platform/vmajor.minor` (for example `google.com/java-gcp/v1.1`).',
  ),
  'canaryMode?': type(
    "'CANARY_MODE_UNSPECIFIED' | 'CANARY_MODE_ALWAYS_ENABLED' | 'CANARY_MODE_ALWAYS_DISABLED' | 'CANARY_MODE_DEFAULT_ENABLED' | 'CANARY_MODE_DEFAULT_DISABLED'",
  ).describe('Used when setting breakpoint canary for this debuggee.'),
  'description?': type('string').describe(
    'Human readable description of the debuggee. Including a human-readable project name, environment name and version information is recommended.',
  ),
  'extSourceContexts?': type(ExtendedSourceContextSchema)
    .array()
    .describe(
      'References to the locations and revisions of the source code used in the deployed application.',
    ),
  'id?': type('string').describe(
    'Unique identifier for the debuggee generated by the controller service.',
  ),
  'isDisabled?': type('boolean').describe(
    'If set to `true`, indicates that the agent should disable itself and detach from the debuggee.',
  ),
  'isInactive?': type('boolean').describe(
    'If set to `true`, indicates that Controller service does not detect any activity from the debuggee agents and the application is possibly stopped.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'A set of custom debuggee properties, populated by the agent, to be displayed to the user.',
  ),
  'project?': type('string').describe(
    'Project the debuggee is associated with. Use project number or id when registering a Google Cloud Platform project.',
  ),
  'sourceContexts?': type(SourceContextSchema)
    .array()
    .describe(
      'References to the locations and revisions of the source code used in the deployed application.',
    ),
  'status?': StatusMessageSchema.describe(
    'Human readable message to be displayed to the user about this debuggee. Absence of this field indicates no status. The message can be either informational or an error status.',
  ),
  'uniquifier?': type('string').describe(
    'Uniquifier to further distinguish the application. It is possible that different applications might have identical values in the debuggee message, thus, incorrectly identified as a single application by the Controller service. This field adds salt to further distinguish the application. Agents should consider seeding this field with value that identifies the code, binary, configuration and environment.',
  ),
}).describe(
  'Represents the debugged application. The application may include one or more replicated processes executing the same code. Each of these processes is attached with a debugger agent, carrying out the debugging commands. Agents attached to the same debuggee identify themselves as such by using exactly the same Debuggee message value when registering.',
)

export type Debuggee = typeof DebuggeeSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GetBreakpointResponseSchema = type({
  'breakpoint?': BreakpointSchema.describe(
    'Complete breakpoint state. The fields `id` and `location` are guaranteed to be set.',
  ),
}).describe('Response for getting breakpoint information.')

export type GetBreakpointResponse = typeof GetBreakpointResponseSchema.infer

export const ListActiveBreakpointsResponseSchema = type({
  'breakpoints?': type(BreakpointSchema)
    .array()
    .describe(
      'List of all active breakpoints. The fields `id` and `location` are guaranteed to be set on each breakpoint.',
    ),
  'nextWaitToken?': type('string').describe(
    'A token that can be used in the next method call to block until the list of breakpoints changes.',
  ),
  'waitExpired?': type('boolean').describe(
    'If set to `true`, indicates that there is no change to the list of active breakpoints and the server-selected timeout has expired. The `breakpoints` field would be empty and should be ignored.',
  ),
}).describe('Response for listing active breakpoints.')

export type ListActiveBreakpointsResponse = typeof ListActiveBreakpointsResponseSchema.infer

export const ListBreakpointsResponseSchema = type({
  'breakpoints?': type(BreakpointSchema)
    .array()
    .describe(
      'List of breakpoints matching the request. The fields `id` and `location` are guaranteed to be set on each breakpoint. The fields: `stack_frames`, `evaluated_expressions` and `variable_table` are cleared on each breakpoint regardless of its status.',
    ),
  'nextWaitToken?': type('string').describe(
    'A wait token that can be used in the next call to `list` (REST) or `ListBreakpoints` (RPC) to block until the list of breakpoints has changes.',
  ),
}).describe('Response for listing breakpoints.')

export type ListBreakpointsResponse = typeof ListBreakpointsResponseSchema.infer

export const ListDebuggeesResponseSchema = type({
  'debuggees?': type(DebuggeeSchema)
    .array()
    .describe(
      'List of debuggees accessible to the calling user. The fields `debuggee.id` and `description` are guaranteed to be set. The `description` field is a human readable field provided by agents and can be displayed to users.',
    ),
}).describe('Response for listing debuggees.')

export type ListDebuggeesResponse = typeof ListDebuggeesResponseSchema.infer

export const RegisterDebuggeeRequestSchema = type({
  'debuggee?': DebuggeeSchema.describe(
    'Required. Debuggee information to register. The fields `project`, `uniquifier`, `description` and `agent_version` of the debuggee must be set.',
  ),
}).describe('Request to register a debuggee.')

export type RegisterDebuggeeRequest = typeof RegisterDebuggeeRequestSchema.infer

export const RegisterDebuggeeResponseSchema = type({
  'agentId?': type('string').describe(
    'A unique ID generated for the agent. Each RegisterDebuggee request will generate a new agent ID.',
  ),
  'debuggee?': DebuggeeSchema.describe(
    'Debuggee resource. The field `id` is guaranteed to be set (in addition to the echoed fields). If the field `is_disabled` is set to `true`, the agent should disable itself by removing all breakpoints and detaching from the application. It should however continue to poll `RegisterDebuggee` until reenabled.',
  ),
}).describe('Response for registering a debuggee.')

export type RegisterDebuggeeResponse = typeof RegisterDebuggeeResponseSchema.infer

export const SetBreakpointResponseSchema = type({
  'breakpoint?': BreakpointSchema.describe(
    'Breakpoint resource. The field `id` is guaranteed to be set (in addition to the echoed fields).',
  ),
}).describe('Response for setting a breakpoint.')

export type SetBreakpointResponse = typeof SetBreakpointResponseSchema.infer

export const UpdateActiveBreakpointRequestSchema = type({
  'breakpoint?': BreakpointSchema.describe(
    'Required. Updated breakpoint information. The field `id` must be set. The agent must echo all Breakpoint specification fields in the update.',
  ),
}).describe('Request to update an active breakpoint.')

export type UpdateActiveBreakpointRequest = typeof UpdateActiveBreakpointRequestSchema.infer

export const UpdateActiveBreakpointResponseSchema = type({}).describe(
  'Response for updating an active breakpoint. The message is defined to allow future extensions.',
)

export type UpdateActiveBreakpointResponse = typeof UpdateActiveBreakpointResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RegisterDebuggeeRequestSchema['~standard'] },
  response: { '~standard': RegisterDebuggeeResponseSchema['~standard'] },
})

export const getV2ControllerDebuggeesDebuggeeIdBreakpointsHandler = defineHandler({
  param: { '~standard': type({ debuggeeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'agentId?': 'string',
      'successOnTimeout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'waitToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListActiveBreakpointsResponseSchema['~standard'] },
})

export const putV2ControllerDebuggeesDebuggeeIdBreakpointsIdHandler = defineHandler({
  param: { '~standard': type({ debuggeeId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateActiveBreakpointRequestSchema['~standard'] },
  response: { '~standard': UpdateActiveBreakpointResponseSchema['~standard'] },
})

export const getV2DebuggerDebuggeesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'clientVersion?': 'string',
      'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'project?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDebuggeesResponseSchema['~standard'] },
})

export const getV2DebuggerDebuggeesDebuggeeIdBreakpointsHandler = defineHandler({
  param: { '~standard': type({ debuggeeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'action.value?': "'CAPTURE' | 'LOG'",
      'clientVersion?': 'string',
      'includeAllUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stripResults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'waitToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBreakpointsResponseSchema['~standard'] },
})

export const postV2DebuggerDebuggeesDebuggeeIdBreakpointsSetHandler = defineHandler({
  param: { '~standard': type({ debuggeeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'canaryOption?':
        "'CANARY_OPTION_UNSPECIFIED' | 'CANARY_OPTION_TRY_ENABLE' | 'CANARY_OPTION_TRY_DISABLE'",
      'clientVersion?': 'string',
    })['~standard'],
  },
  json: { '~standard': BreakpointSchema['~standard'] },
  response: { '~standard': SetBreakpointResponseSchema['~standard'] },
})

export const getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler = defineHandler({
  param: { '~standard': type({ debuggeeId: 'string', breakpointId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'clientVersion?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetBreakpointResponseSchema['~standard'] },
})

export const deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointIdHandler = defineHandler({
  param: { '~standard': type({ debuggeeId: 'string', breakpointId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'clientVersion?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})
