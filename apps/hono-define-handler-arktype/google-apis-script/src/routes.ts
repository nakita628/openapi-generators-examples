import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const GoogleAppsScriptTypeFunctionSchema = type({
  'name?': type('string').describe('The function name in the script project.'),
  'parameters?': type('string[]').describe(
    'The ordered list of parameter names of the function in the script project.',
  ),
}).describe('Represents a function in a script project.')

export type GoogleAppsScriptTypeFunction = typeof GoogleAppsScriptTypeFunctionSchema.infer

export const GoogleAppsScriptTypeFunctionSetSchema = type({
  'values?': type(GoogleAppsScriptTypeFunctionSchema)
    .array()
    .describe('A list of functions composing the set.'),
}).describe('A set of functions. No duplicates are permitted.')

export type GoogleAppsScriptTypeFunctionSet = typeof GoogleAppsScriptTypeFunctionSetSchema.infer

export const GoogleAppsScriptTypeUserSchema = type({
  'domain?': type('string').describe("The user's domain."),
  'email?': type('string').describe("The user's identifying email address."),
  'name?': type('string').describe("The user's display name."),
  'photoUrl?': type('string').describe("The user's photo."),
}).describe('A simple user profile resource.')

export type GoogleAppsScriptTypeUser = typeof GoogleAppsScriptTypeUserSchema.infer

export const FileSchema = type({
  'createTime?': type('string').describe(
    'Creation date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
  ),
  'functionSet?': GoogleAppsScriptTypeFunctionSetSchema.describe(
    'The defined set of functions in the script file, if any.',
  ),
  'lastModifyUser?': GoogleAppsScriptTypeUserSchema.describe(
    'The user who modified the file most recently. This read-only field is only visible to users who have WRITER permission for the script project.',
  ),
  'name?': type('string').describe(
    'The name of the file. The file extension is not part of the file name, which can be identified from the type field.',
  ),
  'source?': type('string').describe('The file content.'),
  'type?': type("'ENUM_TYPE_UNSPECIFIED' | 'SERVER_JS' | 'HTML' | 'JSON'").describe(
    'The type of the file.',
  ),
  'updateTime?': type('string').describe(
    'Last modified date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
  ),
}).describe(
  'An individual file within a script project. A file is a third-party source code created by one or more developers. It can be a server-side JS code, HTML, or a configuration file. Each script project can contain multiple files.',
)

export type File = typeof FileSchema.infer

export const ContentSchema = type({
  'files?': type(FileSchema)
    .array()
    .describe(
      'The list of script project files. One of the files is a script manifest; it must be named "appsscript", must have type of JSON, and include the manifest configurations for the project.',
    ),
  'scriptId?': type('string').describe("The script project's Drive ID."),
}).describe('The Content resource.')

export type Content = typeof ContentSchema.infer

export const CreateProjectRequestSchema = type({
  'parentId?': type('string').describe(
    'The Drive ID of a parent file that the created script project is bound to. This is usually the ID of a Google Doc, Google Sheet, Google Form, or Google Slides file. If not set, a standalone script project is created.',
  ),
  'title?': type('string').describe('The title for the project.'),
}).describe('Request to create a script project. Request to create a script project.')

export type CreateProjectRequest = typeof CreateProjectRequestSchema.infer

export const DeploymentConfigSchema = type({
  'description?': type('string').describe('The description for this deployment.'),
  'manifestFileName?': type('string').describe('The manifest file name for this deployment.'),
  'scriptId?': type('string').describe("The script project's Drive ID."),
  'versionNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version number on which this deployment is based.',
  ),
}).describe('Metadata the defines how a deployment is configured.')

export type DeploymentConfig = typeof DeploymentConfigSchema.infer

export const GoogleAppsScriptTypeAddOnEntryPointSchema = type({
  'addOnType?': type("'UNKNOWN_ADDON_TYPE' | 'GMAIL' | 'DATA_STUDIO'").describe(
    "The add-on's required list of supported container types.",
  ),
  'description?': type('string').describe("The add-on's optional description."),
  'helpUrl?': type('string').describe("The add-on's optional help URL."),
  'postInstallTipUrl?': type('string').describe("The add-on's required post install tip URL."),
  'reportIssueUrl?': type('string').describe("The add-on's optional report issue URL."),
  'title?': type('string').describe("The add-on's required title."),
}).describe('An add-on entry point.')

export type GoogleAppsScriptTypeAddOnEntryPoint =
  typeof GoogleAppsScriptTypeAddOnEntryPointSchema.infer

export const GoogleAppsScriptTypeExecutionApiConfigSchema = type({
  'access?': type(
    "'UNKNOWN_ACCESS' | 'MYSELF' | 'DOMAIN' | 'ANYONE' | 'ANYONE_ANONYMOUS'",
  ).describe('Who has permission to run the API executable.'),
}).describe('API executable entry point configuration.')

export type GoogleAppsScriptTypeExecutionApiConfig =
  typeof GoogleAppsScriptTypeExecutionApiConfigSchema.infer

export const GoogleAppsScriptTypeExecutionApiEntryPointSchema = type({
  'entryPointConfig?': GoogleAppsScriptTypeExecutionApiConfigSchema.describe(
    "The entry point's configuration.",
  ),
}).describe('An API executable entry point.')

export type GoogleAppsScriptTypeExecutionApiEntryPoint =
  typeof GoogleAppsScriptTypeExecutionApiEntryPointSchema.infer

export const GoogleAppsScriptTypeWebAppConfigSchema = type({
  'access?': type(
    "'UNKNOWN_ACCESS' | 'MYSELF' | 'DOMAIN' | 'ANYONE' | 'ANYONE_ANONYMOUS'",
  ).describe('Who has permission to run the web app.'),
  'executeAs?': type("'UNKNOWN_EXECUTE_AS' | 'USER_ACCESSING' | 'USER_DEPLOYING'").describe(
    'Who to execute the web app as.',
  ),
}).describe('Web app entry point configuration.')

export type GoogleAppsScriptTypeWebAppConfig = typeof GoogleAppsScriptTypeWebAppConfigSchema.infer

export const GoogleAppsScriptTypeWebAppEntryPointSchema = type({
  'entryPointConfig?': GoogleAppsScriptTypeWebAppConfigSchema.describe(
    "The entry point's configuration.",
  ),
  'url?': type('string').describe('The URL for the web application.'),
}).describe('A web application entry point.')

export type GoogleAppsScriptTypeWebAppEntryPoint =
  typeof GoogleAppsScriptTypeWebAppEntryPointSchema.infer

export const EntryPointSchema = type({
  'addOn?': GoogleAppsScriptTypeAddOnEntryPointSchema.describe('Add-on properties.'),
  'entryPointType?': type(
    "'ENTRY_POINT_TYPE_UNSPECIFIED' | 'WEB_APP' | 'EXECUTION_API' | 'ADD_ON'",
  ).describe('The type of the entry point.'),
  'executionApi?': GoogleAppsScriptTypeExecutionApiEntryPointSchema.describe(
    'An entry point specification for Apps Script API execution calls.',
  ),
  'webApp?': GoogleAppsScriptTypeWebAppEntryPointSchema.describe(
    'An entry point specification for web apps.',
  ),
}).describe('A configuration that defines how a deployment is accessed externally.')

export type EntryPoint = typeof EntryPointSchema.infer

export const DeploymentSchema = type({
  'deploymentConfig?': DeploymentConfigSchema.describe('The deployment configuration.'),
  'deploymentId?': type('string').describe('The deployment ID for this deployment.'),
  'entryPoints?': type(EntryPointSchema).array().describe("The deployment's entry points."),
  'updateTime?': type('string').describe('Last modified date time stamp.'),
}).describe('Representation of a single script deployment.')

export type Deployment = typeof DeploymentSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const ValueSchema = scope({
  StructSchema: [
    {
      'fields?': [{ '[string]': 'ValueSchema' }, '@', 'Unordered map of dynamically typed values.'],
    },
    '@',
    '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
  ],
  ValueSchema: [
    {
      'boolValue?': ['boolean', '@', 'Represents a boolean value.'],
      'bytesValue?': ['string', '@', 'Represents raw byte values.'],
      'dateValue?': ['string', '@', 'Represents a date in ms since the epoch.'],
      'listValue?': ['ListValueSchema', '@', 'Represents a repeated `Value`.'],
      'nullValue?': ["'NULL_VALUE'", '@', 'Represents a null value.'],
      'numberValue?': ['number', '@', 'Represents a double value.'],
      'protoValue?': [
        {
          '[string]': [
            'unknown',
            '@',
            'Properties of the object. Contains field @type with type URL.',
          ],
        },
        '@',
        'Represents a structured proto value.',
      ],
      'stringValue?': ['string', '@', 'Represents a string value.'],
      'structValue?': ['StructSchema', '@', 'Represents a structured value.'],
    },
    '@',
    '`Value` represents a dynamically typed value which is the outcome of an executed script.',
  ],
  ListValueSchema: [
    { 'values?': ['ValueSchema[]', '@', 'Repeated field of dynamically typed values.'] },
    '@',
    '`ListValue` is a wrapper around a repeated field of values.',
  ],
}).export().ValueSchema

export type Value = typeof ValueSchema.infer

export const ListValueSchema = scope({
  StructSchema: [
    {
      'fields?': [{ '[string]': 'ValueSchema' }, '@', 'Unordered map of dynamically typed values.'],
    },
    '@',
    '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
  ],
  ValueSchema: [
    {
      'boolValue?': ['boolean', '@', 'Represents a boolean value.'],
      'bytesValue?': ['string', '@', 'Represents raw byte values.'],
      'dateValue?': ['string', '@', 'Represents a date in ms since the epoch.'],
      'listValue?': ['ListValueSchema', '@', 'Represents a repeated `Value`.'],
      'nullValue?': ["'NULL_VALUE'", '@', 'Represents a null value.'],
      'numberValue?': ['number', '@', 'Represents a double value.'],
      'protoValue?': [
        {
          '[string]': [
            'unknown',
            '@',
            'Properties of the object. Contains field @type with type URL.',
          ],
        },
        '@',
        'Represents a structured proto value.',
      ],
      'stringValue?': ['string', '@', 'Represents a string value.'],
      'structValue?': ['StructSchema', '@', 'Represents a structured value.'],
    },
    '@',
    '`Value` represents a dynamically typed value which is the outcome of an executed script.',
  ],
  ListValueSchema: [
    { 'values?': ['ValueSchema[]', '@', 'Repeated field of dynamically typed values.'] },
    '@',
    '`ListValue` is a wrapper around a repeated field of values.',
  ],
}).export().ListValueSchema

export type ListValue = typeof ListValueSchema.infer

export const StructSchema = scope({
  StructSchema: [
    {
      'fields?': [{ '[string]': 'ValueSchema' }, '@', 'Unordered map of dynamically typed values.'],
    },
    '@',
    '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
  ],
  ValueSchema: [
    {
      'boolValue?': ['boolean', '@', 'Represents a boolean value.'],
      'bytesValue?': ['string', '@', 'Represents raw byte values.'],
      'dateValue?': ['string', '@', 'Represents a date in ms since the epoch.'],
      'listValue?': ['ListValueSchema', '@', 'Represents a repeated `Value`.'],
      'nullValue?': ["'NULL_VALUE'", '@', 'Represents a null value.'],
      'numberValue?': ['number', '@', 'Represents a double value.'],
      'protoValue?': [
        {
          '[string]': [
            'unknown',
            '@',
            'Properties of the object. Contains field @type with type URL.',
          ],
        },
        '@',
        'Represents a structured proto value.',
      ],
      'stringValue?': ['string', '@', 'Represents a string value.'],
      'structValue?': ['StructSchema', '@', 'Represents a structured value.'],
    },
    '@',
    '`Value` represents a dynamically typed value which is the outcome of an executed script.',
  ],
  ListValueSchema: [
    { 'values?': ['ValueSchema[]', '@', 'Repeated field of dynamically typed values.'] },
    '@',
    '`ListValue` is a wrapper around a repeated field of values.',
  ],
}).export().StructSchema

export type Struct = typeof StructSchema.infer

export const ScriptExecutionResultSchema = type({
  'returnValue?': ValueSchema.describe('The returned value of the execution.'),
}).describe('The result of an execution.')

export type ScriptExecutionResult = typeof ScriptExecutionResultSchema.infer

export const ExecuteStreamResponseSchema = type({
  'result?': ScriptExecutionResultSchema.describe('The result of the execution.'),
}).describe('The response for executing or debugging a function in an Apps Script project.')

export type ExecuteStreamResponse = typeof ExecuteStreamResponseSchema.infer

export const ScriptStackTraceElementSchema = type({
  'function?': type('string').describe('The name of the function that failed.'),
  'lineNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The line number where the script failed.',
  ),
}).describe('A stack trace through the script that shows where the execution failed.')

export type ScriptStackTraceElement = typeof ScriptStackTraceElementSchema.infer

export const ExecutionErrorSchema = type({
  'errorMessage?': type('string').describe(
    "The error message thrown by Apps Script, usually localized into the user's language.",
  ),
  'errorType?': type('string').describe(
    'The error type, for example `TypeError` or `ReferenceError`. If the error type is unavailable, this field is not included.',
  ),
  'scriptStackTraceElements?': type(ScriptStackTraceElementSchema)
    .array()
    .describe(
      'An array of objects that provide a stack trace through the script to show where the execution failed, with the deepest call first.',
    ),
}).describe(
  "An object that provides information about the nature of an error resulting from an attempted execution of a script function using the Apps Script API. If a run call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains a Status object. The `Status` object's `details` field contains an array with a single one of these `ExecutionError` objects.",
)

export type ExecutionError = typeof ExecutionErrorSchema.infer

export const ExecutionRequestSchema = type({
  'devMode?': type('boolean').describe(
    'If `true` and the user is an owner of the script, the script runs at the most recently saved version rather than the version deployed for use with the Apps Script API. Optional; default is `false`.',
  ),
  'function?': type('string').describe(
    'The name of the function to execute in the given script. The name does not include parentheses or parameters. It can reference a function in an included library such as `Library.libFunction1`.',
  ),
  'parameters?': type('unknown[]').describe(
    'The parameters to be passed to the function being executed. The object type for each parameter should match the expected type in Apps Script. Parameters cannot be Apps Script-specific object types (such as a `Document` or a `Calendar`); they can only be primitive types such as `string`, `number`, `array`, `object`, or `boolean`. Optional.',
  ),
  'sessionState?': type('string').describe(
    '*Deprecated*. For use with Android add-ons only. An ID that represents the user\'s current session in the Android app for Google Docs or Sheets, included as extra data in the [Intent](https://developer.android.com/guide/components/intents-filters.html) that launches the add-on. When an Android add-on is run with a session state, it gains the privileges of a [bound](https://developers.google.com/apps-script/guides/bound) script—that is, it can access information like the user\'s current cursor position (in Docs) or selected cell (in Sheets). To retrieve the state, call `Intent.getStringExtra("com.google.android.apps.docs.addons.SessionState")`. Optional.',
  ),
}).describe(
  'A request to run the function in a script. The script is identified by the specified `script_id`. Executing a function on a script returns results based on the implementation of the script.',
)

export type ExecutionRequest = typeof ExecutionRequestSchema.infer

export const ExecutionResponseSchema = type({
  'result?': type('unknown').describe(
    'The return value of the script function. The type matches the object type returned in Apps Script. Functions called using the Apps Script API cannot return Apps Script-specific objects (such as a `Document` or a `Calendar`); they can only return primitive types such as a `string`, `number`, `array`, `object`, or `boolean`.',
  ),
}).describe(
  "An object that provides the return value of a function executed using the Apps Script API. If the script function returns successfully, the response body's response field contains this `ExecutionResponse` object.",
)

export type ExecutionResponse = typeof ExecutionResponseSchema.infer

export const GoogleAppsScriptTypeProcessSchema = type({
  'duration?': type('string').describe('Duration the execution spent executing.'),
  'functionName?': type('string').describe('Name of the function the started the execution.'),
  'processStatus?': type(
    "'PROCESS_STATUS_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'TIMED_OUT' | 'UNKNOWN' | 'DELAYED'",
  ).describe('The executions status.'),
  'processType?': type(
    "'PROCESS_TYPE_UNSPECIFIED' | 'ADD_ON' | 'EXECUTION_API' | 'TIME_DRIVEN' | 'TRIGGER' | 'WEBAPP' | 'EDITOR' | 'SIMPLE_TRIGGER' | 'MENU' | 'BATCH_TASK'",
  ).describe('The executions type.'),
  'projectName?': type('string').describe('Name of the script being executed.'),
  'startTime?': type('string').describe('Time the execution started.'),
  'userAccessLevel?': type(
    "'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'",
  ).describe('The executing users access level to the script.'),
}).describe(
  'Representation of a single script process execution that was started from the script editor, a trigger, an application, or using the Apps Script API. This is distinct from the `Operation` resource, which only represents executions started via the Apps Script API.',
)

export type GoogleAppsScriptTypeProcess = typeof GoogleAppsScriptTypeProcessSchema.infer

export const ListDeploymentsResponseSchema = type({
  'deployments?': type(DeploymentSchema).array().describe('The list of deployments.'),
  'nextPageToken?': type('string').describe(
    'The token that can be used in the next call to get the next page of results.',
  ),
}).describe('Response with the list of deployments for the specified Apps Script project.')

export type ListDeploymentsResponse = typeof ListDeploymentsResponseSchema.infer

export const ListScriptProcessesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token for the next page of results. If empty, there are no more pages remaining.',
  ),
  'processes?': type(GoogleAppsScriptTypeProcessSchema)
    .array()
    .describe('List of processes matching request parameters.'),
}).describe('Response with the list of Process resources.')

export type ListScriptProcessesResponse = typeof ListScriptProcessesResponseSchema.infer

export const ListUserProcessesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token for the next page of results. If empty, there are no more pages remaining.',
  ),
  'processes?': type(GoogleAppsScriptTypeProcessSchema)
    .array()
    .describe('List of processes matching request parameters.'),
}).describe('Response with the list of Process resources.')

export type ListUserProcessesResponse = typeof ListUserProcessesResponseSchema.infer

export const VersionSchema = type({
  'createTime?': type('string').describe('When the version was created.'),
  'description?': type('string').describe('The description for this version.'),
  'scriptId?': type('string').describe("The script project's Drive ID."),
  'versionNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The incremental ID that is created by Apps Script when a version is created. This is system assigned number and is immutable once created.',
  ),
}).describe(
  'A resource representing a script project version. A version is a "snapshot" of a script project and is similar to a read-only branched release. When creating deployments, the version to use must be specified.',
)

export type Version = typeof VersionSchema.infer

export const ListVersionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The token use to fetch the next page of records. if not exist in the response, that means no more versions to list.',
  ),
  'versions?': type(VersionSchema).array().describe('The list of versions.'),
}).describe('Response with the list of the versions for the specified script project.')

export type ListVersionsResponse = typeof ListVersionsResponseSchema.infer

export const MetricsValueSchema = type({
  'endTime?': type('string').describe('Required field indicating the end time of the interval.'),
  'startTime?': type('string').describe(
    'Required field indicating the start time of the interval.',
  ),
  'value?': type('string').describe('Indicates the number of executions counted.'),
}).describe('Metrics value that holds number of executions counted.')

export type MetricsValue = typeof MetricsValueSchema.infer

export const MetricsSchema = type({
  'activeUsers?': type(MetricsValueSchema).array().describe('Number of active users.'),
  'failedExecutions?': type(MetricsValueSchema).array().describe('Number of failed executions.'),
  'totalExecutions?': type(MetricsValueSchema).array().describe('Number of total executions.'),
}).describe(
  'Resource containing usage stats for a given script, based on the supplied filter and mask present in the request.',
)

export type Metrics = typeof MetricsSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code. For this API, this value either: - 10, indicating a `SCRIPT_TIMEOUT` error, - 3, indicating an `INVALID_ARGUMENT` error, or - 1, indicating a `CANCELLED` execution. ',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'An array that contains a single ExecutionError object that provides information about the nature of the error.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which is in English. Any user-facing error message is localized and sent in the details field, or localized by the client.',
  ),
}).describe(
  "If a `run` call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains this `Status` object.",
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'This field indicates whether the script execution has completed. A completed execution has a populated `response` field containing the ExecutionResponse from function that was executed.',
  ),
  'error?': StatusSchema.describe(
    "If a `run` call succeeds but the script function (or Apps Script itself) throws an exception, this field contains a Status object. The `Status` object's `details` field contains an array with a single ExecutionError object that provides information about the nature of the error.",
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    "If the script function returns successfully, this field contains an ExecutionResponse object with the function's return value.",
  ),
}).describe(
  "A representation of an execution of an Apps Script function started with run. The execution response does not arrive until the function finishes executing. The maximum execution runtime is listed in the [Apps Script quotas guide](/apps-script/guides/services/quotas#current_limitations). After execution has started, it can have one of four outcomes: - If the script function returns successfully, the response field contains an ExecutionResponse object with the function's return value in the object's `result` field. - If the script function (or Apps Script itself) throws an exception, the error field contains a Status object. The `Status` object's `details` field contains an array with a single ExecutionError object that provides information about the nature of the error. - If the execution has not yet completed, the done field is `false` and the neither the `response` nor `error` fields are present. - If the `run` call itself fails (for example, because of a malformed request or an authorization error), the method returns an HTTP response code in the 4XX range with a different format for the response body. Client libraries automatically convert a 4XX response into an exception class. ",
)

export type Operation = typeof OperationSchema.infer

export const ProjectSchema = type({
  'createTime?': type('string').describe('When the script was created.'),
  'creator?': GoogleAppsScriptTypeUserSchema.describe('User who originally created the script.'),
  'lastModifyUser?': GoogleAppsScriptTypeUserSchema.describe('User who last modified the script.'),
  'parentId?': type('string').describe(
    "The parent's Drive ID that the script will be attached to. This is usually the ID of a Google Document or Google Sheet. This filed is optional, and if not set, a stand-alone script will be created.",
  ),
  'scriptId?': type('string').describe("The script project's Drive ID."),
  'title?': type('string').describe('The title for the project.'),
  'updateTime?': type('string').describe('When the script was last updated.'),
}).describe('The script project resource.')

export type Project = typeof ProjectSchema.infer

export const UpdateDeploymentRequestSchema = type({
  'deploymentConfig?': DeploymentConfigSchema.describe('The deployment configuration.'),
}).describe('Request with deployment information to update an existing deployment.')

export type UpdateDeploymentRequest = typeof UpdateDeploymentRequestSchema.infer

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
        'https://mail.google.com/':
          'Read, compose, send, and permanently delete all your email from Gmail',
        'https://www.google.com/calendar/feeds':
          'See, edit, share, and permanently delete all the calendars you can access using Google Calendar',
        'https://www.google.com/m8/feeds':
          'See, edit, download, and permanently delete your contacts',
        'https://www.googleapis.com/auth/admin.directory.group':
          'View and manage the provisioning of groups on your domain',
        'https://www.googleapis.com/auth/admin.directory.user':
          'View and manage the provisioning of users on your domain',
        'https://www.googleapis.com/auth/documents':
          'See, edit, create, and delete all your Google Docs documents',
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/forms': 'View and manage your forms in Google Drive',
        'https://www.googleapis.com/auth/forms.currentonly':
          'View and manage forms that this application has been installed in',
        'https://www.googleapis.com/auth/groups': 'View and manage your Google Groups',
        'https://www.googleapis.com/auth/script.deployments':
          'Create and update Google Apps Script deployments',
        'https://www.googleapis.com/auth/script.deployments.readonly':
          'View Google Apps Script deployments',
        'https://www.googleapis.com/auth/script.metrics':
          "View Google Apps Script project's metrics",
        'https://www.googleapis.com/auth/script.processes': 'View Google Apps Script processes',
        'https://www.googleapis.com/auth/script.projects':
          'Create and update Google Apps Script projects',
        'https://www.googleapis.com/auth/script.projects.readonly':
          'View Google Apps Script projects',
        'https://www.googleapis.com/auth/spreadsheets':
          'See, edit, create, and delete all your Google Sheets spreadsheets',
        'https://www.googleapis.com/auth/userinfo.email':
          'See your primary Google Account email address',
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
        'https://mail.google.com/':
          'Read, compose, send, and permanently delete all your email from Gmail',
        'https://www.google.com/calendar/feeds':
          'See, edit, share, and permanently delete all the calendars you can access using Google Calendar',
        'https://www.google.com/m8/feeds':
          'See, edit, download, and permanently delete your contacts',
        'https://www.googleapis.com/auth/admin.directory.group':
          'View and manage the provisioning of groups on your domain',
        'https://www.googleapis.com/auth/admin.directory.user':
          'View and manage the provisioning of users on your domain',
        'https://www.googleapis.com/auth/documents':
          'See, edit, create, and delete all your Google Docs documents',
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/forms': 'View and manage your forms in Google Drive',
        'https://www.googleapis.com/auth/forms.currentonly':
          'View and manage forms that this application has been installed in',
        'https://www.googleapis.com/auth/groups': 'View and manage your Google Groups',
        'https://www.googleapis.com/auth/script.deployments':
          'Create and update Google Apps Script deployments',
        'https://www.googleapis.com/auth/script.deployments.readonly':
          'View Google Apps Script deployments',
        'https://www.googleapis.com/auth/script.metrics':
          "View Google Apps Script project's metrics",
        'https://www.googleapis.com/auth/script.processes': 'View Google Apps Script processes',
        'https://www.googleapis.com/auth/script.projects':
          'Create and update Google Apps Script projects',
        'https://www.googleapis.com/auth/script.projects.readonly':
          'View Google Apps Script projects',
        'https://www.googleapis.com/auth/spreadsheets':
          'See, edit, create, and delete all your Google Sheets spreadsheets',
        'https://www.googleapis.com/auth/userinfo.email':
          'See your primary Google Account email address',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1ProcessesHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'userProcessFilter.deploymentId?': 'string',
      'userProcessFilter.endTime?': 'string',
      'userProcessFilter.functionName?': 'string',
      'userProcessFilter.projectName?': 'string',
      'userProcessFilter.scriptId?': 'string',
      'userProcessFilter.startTime?': 'string',
      'userProcessFilter.statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'PROCESS_STATUS_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'TIMED_OUT' | 'UNKNOWN' | 'DELAYED'",
        ).array(),
      ),
      'userProcessFilter.types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'PROCESS_TYPE_UNSPECIFIED' | 'ADD_ON' | 'EXECUTION_API' | 'TIME_DRIVEN' | 'TRIGGER' | 'WEBAPP' | 'EDITOR' | 'SIMPLE_TRIGGER' | 'MENU' | 'BATCH_TASK'",
        ).array(),
      ),
      'userProcessFilter.userAccessLevels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ListUserProcessesResponseSchema['~standard'] },
})

export const getV1ProcessesListScriptProcessesHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'scriptId?': 'string',
      'scriptProcessFilter.deploymentId?': 'string',
      'scriptProcessFilter.endTime?': 'string',
      'scriptProcessFilter.functionName?': 'string',
      'scriptProcessFilter.startTime?': 'string',
      'scriptProcessFilter.statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'PROCESS_STATUS_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'TIMED_OUT' | 'UNKNOWN' | 'DELAYED'",
        ).array(),
      ),
      'scriptProcessFilter.types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'PROCESS_TYPE_UNSPECIFIED' | 'ADD_ON' | 'EXECUTION_API' | 'TIME_DRIVEN' | 'TRIGGER' | 'WEBAPP' | 'EDITOR' | 'SIMPLE_TRIGGER' | 'MENU' | 'BATCH_TASK'",
        ).array(),
      ),
      'scriptProcessFilter.userAccessLevels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ListScriptProcessesResponseSchema['~standard'] },
})

export const postV1ProjectsHandler = defineHandler({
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
  json: { '~standard': CreateProjectRequestSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getV1ProjectsScriptIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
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
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getV1ProjectsScriptIdContentHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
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
      'versionNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContentSchema['~standard'] },
})

export const putV1ProjectsScriptIdContentHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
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
  json: { '~standard': ContentSchema['~standard'] },
  response: { '~standard': ContentSchema['~standard'] },
})

export const getV1ProjectsScriptIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDeploymentsResponseSchema['~standard'] },
})

export const postV1ProjectsScriptIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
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
  json: { '~standard': DeploymentConfigSchema['~standard'] },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const getV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string', deploymentId: 'string' })['~standard'] },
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
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const putV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string', deploymentId: 'string' })['~standard'] },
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
  json: { '~standard': UpdateDeploymentRequestSchema['~standard'] },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const deleteV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string', deploymentId: 'string' })['~standard'] },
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1ProjectsScriptIdMetricsHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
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
      'metricsFilter.deploymentId?': 'string',
      'metricsGranularity?': "'UNSPECIFIED_GRANULARITY' | 'WEEKLY' | 'DAILY'",
    })['~standard'],
  },
  response: { '~standard': MetricsSchema['~standard'] },
})

export const getV1ProjectsScriptIdVersionsHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVersionsResponseSchema['~standard'] },
})

export const postV1ProjectsScriptIdVersionsHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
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
  json: { '~standard': VersionSchema['~standard'] },
  response: { '~standard': VersionSchema['~standard'] },
})

export const getV1ProjectsScriptIdVersionsVersionNumberHandler = defineHandler({
  param: {
    '~standard': type({
      scriptId: 'string',
      versionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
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
  response: { '~standard': VersionSchema['~standard'] },
})

export const postV1ScriptsScriptIdRunHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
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
  json: { '~standard': ExecutionRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
