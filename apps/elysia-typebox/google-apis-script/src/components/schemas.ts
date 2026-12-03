import { t } from 'elysia'

export const GoogleAppsScriptTypeFunctionSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The function name in the script project.' })),
    parameters: t.Optional(
      t.Array(t.String(), {
        description: 'The ordered list of parameter names of the function in the script project.',
      }),
    ),
  },
  { description: 'Represents a function in a script project.' },
)

export const GoogleAppsScriptTypeFunctionSetSchema = t.Object(
  {
    values: t.Optional(
      t.Array(GoogleAppsScriptTypeFunctionSchema, {
        description: 'A list of functions composing the set.',
      }),
    ),
  },
  { description: 'A set of functions. No duplicates are permitted.' },
)

export const GoogleAppsScriptTypeUserSchema = t.Object(
  {
    domain: t.Optional(t.String({ description: "The user's domain." })),
    email: t.Optional(t.String({ description: "The user's identifying email address." })),
    name: t.Optional(t.String({ description: "The user's display name." })),
    photoUrl: t.Optional(t.String({ description: "The user's photo." })),
  },
  { description: 'A simple user profile resource.' },
)

export const FileSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({
        description:
          'Creation date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
      }),
    ),
    functionSet: t.Optional(GoogleAppsScriptTypeFunctionSetSchema),
    lastModifyUser: t.Optional(GoogleAppsScriptTypeUserSchema),
    name: t.Optional(
      t.String({
        description:
          'The name of the file. The file extension is not part of the file name, which can be identified from the type field.',
      }),
    ),
    source: t.Optional(t.String({ description: 'The file content.' })),
    type: t.Optional(
      t.UnionEnum(['ENUM_TYPE_UNSPECIFIED', 'SERVER_JS', 'HTML', 'JSON'], {
        description: 'The type of the file.',
        default: undefined,
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description:
          'Last modified date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
      }),
    ),
  },
  {
    description:
      'An individual file within a script project. A file is a third-party source code created by one or more developers. It can be a server-side JS code, HTML, or a configuration file. Each script project can contain multiple files.',
  },
)

export const ContentSchema = t.Object(
  {
    files: t.Optional(
      t.Array(FileSchema, {
        description:
          'The list of script project files. One of the files is a script manifest; it must be named "appsscript", must have type of JSON, and include the manifest configurations for the project.',
      }),
    ),
    scriptId: t.Optional(t.String({ description: "The script project's Drive ID." })),
  },
  { description: 'The Content resource.' },
)

export const CreateProjectRequestSchema = t.Object(
  {
    parentId: t.Optional(
      t.String({
        description:
          'The Drive ID of a parent file that the created script project is bound to. This is usually the ID of a Google Doc, Google Sheet, Google Form, or Google Slides file. If not set, a standalone script project is created.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title for the project.' })),
  },
  { description: 'Request to create a script project. Request to create a script project.' },
)

export const DeploymentConfigSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description for this deployment.' })),
    manifestFileName: t.Optional(
      t.String({ description: 'The manifest file name for this deployment.' }),
    ),
    scriptId: t.Optional(t.String({ description: "The script project's Drive ID." })),
    versionNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The version number on which this deployment is based.',
      }),
    ),
  },
  { description: 'Metadata the defines how a deployment is configured.' },
)

export const GoogleAppsScriptTypeAddOnEntryPointSchema = t.Object(
  {
    addOnType: t.Optional(
      t.UnionEnum(['UNKNOWN_ADDON_TYPE', 'GMAIL', 'DATA_STUDIO'], {
        description: "The add-on's required list of supported container types.",
        default: undefined,
      }),
    ),
    description: t.Optional(t.String({ description: "The add-on's optional description." })),
    helpUrl: t.Optional(t.String({ description: "The add-on's optional help URL." })),
    postInstallTipUrl: t.Optional(
      t.String({ description: "The add-on's required post install tip URL." }),
    ),
    reportIssueUrl: t.Optional(
      t.String({ description: "The add-on's optional report issue URL." }),
    ),
    title: t.Optional(t.String({ description: "The add-on's required title." })),
  },
  { description: 'An add-on entry point.' },
)

export const GoogleAppsScriptTypeExecutionApiConfigSchema = t.Object(
  {
    access: t.Optional(
      t.UnionEnum(['UNKNOWN_ACCESS', 'MYSELF', 'DOMAIN', 'ANYONE', 'ANYONE_ANONYMOUS'], {
        description: 'Who has permission to run the API executable.',
        default: undefined,
      }),
    ),
  },
  { description: 'API executable entry point configuration.' },
)

export const GoogleAppsScriptTypeExecutionApiEntryPointSchema = t.Object(
  { entryPointConfig: t.Optional(GoogleAppsScriptTypeExecutionApiConfigSchema) },
  { description: 'An API executable entry point.' },
)

export const GoogleAppsScriptTypeWebAppConfigSchema = t.Object(
  {
    access: t.Optional(
      t.UnionEnum(['UNKNOWN_ACCESS', 'MYSELF', 'DOMAIN', 'ANYONE', 'ANYONE_ANONYMOUS'], {
        description: 'Who has permission to run the web app.',
        default: undefined,
      }),
    ),
    executeAs: t.Optional(
      t.UnionEnum(['UNKNOWN_EXECUTE_AS', 'USER_ACCESSING', 'USER_DEPLOYING'], {
        description: 'Who to execute the web app as.',
        default: undefined,
      }),
    ),
  },
  { description: 'Web app entry point configuration.' },
)

export const GoogleAppsScriptTypeWebAppEntryPointSchema = t.Object(
  {
    entryPointConfig: t.Optional(GoogleAppsScriptTypeWebAppConfigSchema),
    url: t.Optional(t.String({ description: 'The URL for the web application.' })),
  },
  { description: 'A web application entry point.' },
)

export const EntryPointSchema = t.Object(
  {
    addOn: t.Optional(GoogleAppsScriptTypeAddOnEntryPointSchema),
    entryPointType: t.Optional(
      t.UnionEnum(['ENTRY_POINT_TYPE_UNSPECIFIED', 'WEB_APP', 'EXECUTION_API', 'ADD_ON'], {
        description: 'The type of the entry point.',
        default: undefined,
      }),
    ),
    executionApi: t.Optional(GoogleAppsScriptTypeExecutionApiEntryPointSchema),
    webApp: t.Optional(GoogleAppsScriptTypeWebAppEntryPointSchema),
  },
  { description: 'A configuration that defines how a deployment is accessed externally.' },
)

export const DeploymentSchema = t.Object(
  {
    deploymentConfig: t.Optional(DeploymentConfigSchema),
    deploymentId: t.Optional(t.String({ description: 'The deployment ID for this deployment.' })),
    entryPoints: t.Optional(
      t.Array(EntryPointSchema, { description: "The deployment's entry points." }),
    ),
    updateTime: t.Optional(t.String({ description: 'Last modified date time stamp.' })),
  },
  { description: 'Representation of a single script deployment.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ValueSchema = t.Recursive((Self) =>
  t.Object(
    {
      boolValue: t.Optional(t.Boolean({ description: 'Represents a boolean value.' })),
      bytesValue: t.Optional(
        t.String({ format: 'byte', description: 'Represents raw byte values.' }),
      ),
      dateValue: t.Optional(t.String({ description: 'Represents a date in ms since the epoch.' })),
      listValue: t.Optional(
        t.Object(
          {
            values: t.Optional(
              t.Array(Self, { description: 'Repeated field of dynamically typed values.' }),
            ),
          },
          { description: '`ListValue` is a wrapper around a repeated field of values.' },
        ),
      ),
      nullValue: t.Optional(t.Literal('NULL_VALUE', { description: 'Represents a null value.' })),
      numberValue: t.Optional(
        t.Number({ format: 'double', description: 'Represents a double value.' }),
      ),
      protoValue: t.Optional(
        t.Record(t.String(), t.Unknown(), { description: 'Represents a structured proto value.' }),
      ),
      stringValue: t.Optional(t.String({ description: 'Represents a string value.' })),
      structValue: t.Optional(
        t.Object(
          {
            fields: t.Optional(
              t.Record(t.String(), Self, {
                description: 'Unordered map of dynamically typed values.',
              }),
            ),
          },
          {
            description:
              '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
          },
        ),
      ),
    },
    {
      description:
        '`Value` represents a dynamically typed value which is the outcome of an executed script.',
    },
  ),
)

export const StructSchema = t.Object(
  {
    fields: t.Optional(
      t.Record(t.String(), ValueSchema, {
        description: 'Unordered map of dynamically typed values.',
      }),
    ),
  },
  {
    description:
      '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
  },
)

export const ListValueSchema = t.Object(
  {
    values: t.Optional(
      t.Array(ValueSchema, { description: 'Repeated field of dynamically typed values.' }),
    ),
  },
  { description: '`ListValue` is a wrapper around a repeated field of values.' },
)

export const ScriptExecutionResultSchema = t.Object(
  { returnValue: t.Optional(ValueSchema) },
  { description: 'The result of an execution.' },
)

export const ExecuteStreamResponseSchema = t.Object(
  { result: t.Optional(ScriptExecutionResultSchema) },
  { description: 'The response for executing or debugging a function in an Apps Script project.' },
)

export const ScriptStackTraceElementSchema = t.Object(
  {
    function: t.Optional(t.String({ description: 'The name of the function that failed.' })),
    lineNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The line number where the script failed.',
      }),
    ),
  },
  { description: 'A stack trace through the script that shows where the execution failed.' },
)

export const ExecutionErrorSchema = t.Object(
  {
    errorMessage: t.Optional(
      t.String({
        description:
          "The error message thrown by Apps Script, usually localized into the user's language.",
      }),
    ),
    errorType: t.Optional(
      t.String({
        description:
          'The error type, for example `TypeError` or `ReferenceError`. If the error type is unavailable, this field is not included.',
      }),
    ),
    scriptStackTraceElements: t.Optional(
      t.Array(ScriptStackTraceElementSchema, {
        description:
          'An array of objects that provide a stack trace through the script to show where the execution failed, with the deepest call first.',
      }),
    ),
  },
  {
    description:
      "An object that provides information about the nature of an error resulting from an attempted execution of a script function using the Apps Script API. If a run call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains a Status object. The `Status` object's `details` field contains an array with a single one of these `ExecutionError` objects.",
  },
)

export const ExecutionRequestSchema = t.Object(
  {
    devMode: t.Optional(
      t.Boolean({
        description:
          'If `true` and the user is an owner of the script, the script runs at the most recently saved version rather than the version deployed for use with the Apps Script API. Optional; default is `false`.',
      }),
    ),
    function: t.Optional(
      t.String({
        description:
          'The name of the function to execute in the given script. The name does not include parentheses or parameters. It can reference a function in an included library such as `Library.libFunction1`.',
      }),
    ),
    parameters: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'The parameters to be passed to the function being executed. The object type for each parameter should match the expected type in Apps Script. Parameters cannot be Apps Script-specific object types (such as a `Document` or a `Calendar`); they can only be primitive types such as `string`, `number`, `array`, `object`, or `boolean`. Optional.',
      }),
    ),
    sessionState: t.Optional(
      t.String({
        description:
          '*Deprecated*. For use with Android add-ons only. An ID that represents the user\'s current session in the Android app for Google Docs or Sheets, included as extra data in the [Intent](https://developer.android.com/guide/components/intents-filters.html) that launches the add-on. When an Android add-on is run with a session state, it gains the privileges of a [bound](https://developers.google.com/apps-script/guides/bound) script—that is, it can access information like the user\'s current cursor position (in Docs) or selected cell (in Sheets). To retrieve the state, call `Intent.getStringExtra("com.google.android.apps.docs.addons.SessionState")`. Optional.',
      }),
    ),
  },
  {
    description:
      'A request to run the function in a script. The script is identified by the specified `script_id`. Executing a function on a script returns results based on the implementation of the script.',
  },
)

export const ExecutionResponseSchema = t.Object(
  { result: t.Optional(t.Unknown()) },
  {
    description:
      "An object that provides the return value of a function executed using the Apps Script API. If the script function returns successfully, the response body's response field contains this `ExecutionResponse` object.",
  },
)

export const GoogleAppsScriptTypeProcessSchema = t.Object(
  {
    duration: t.Optional(t.String({ description: 'Duration the execution spent executing.' })),
    functionName: t.Optional(
      t.String({ description: 'Name of the function the started the execution.' }),
    ),
    processStatus: t.Optional(
      t.UnionEnum(
        [
          'PROCESS_STATUS_UNSPECIFIED',
          'RUNNING',
          'PAUSED',
          'COMPLETED',
          'CANCELED',
          'FAILED',
          'TIMED_OUT',
          'UNKNOWN',
          'DELAYED',
        ],
        { description: 'The executions status.', default: undefined },
      ),
    ),
    processType: t.Optional(
      t.UnionEnum(
        [
          'PROCESS_TYPE_UNSPECIFIED',
          'ADD_ON',
          'EXECUTION_API',
          'TIME_DRIVEN',
          'TRIGGER',
          'WEBAPP',
          'EDITOR',
          'SIMPLE_TRIGGER',
          'MENU',
          'BATCH_TASK',
        ],
        { description: 'The executions type.', default: undefined },
      ),
    ),
    projectName: t.Optional(t.String({ description: 'Name of the script being executed.' })),
    startTime: t.Optional(t.String({ description: 'Time the execution started.' })),
    userAccessLevel: t.Optional(
      t.UnionEnum(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER'], {
        description: 'The executing users access level to the script.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Representation of a single script process execution that was started from the script editor, a trigger, an application, or using the Apps Script API. This is distinct from the `Operation` resource, which only represents executions started via the Apps Script API.',
  },
)

export const ListDeploymentsResponseSchema = t.Object(
  {
    deployments: t.Optional(t.Array(DeploymentSchema, { description: 'The list of deployments.' })),
    nextPageToken: t.Optional(
      t.String({
        description: 'The token that can be used in the next call to get the next page of results.',
      }),
    ),
  },
  { description: 'Response with the list of deployments for the specified Apps Script project.' },
)

export const ListScriptProcessesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token for the next page of results. If empty, there are no more pages remaining.',
      }),
    ),
    processes: t.Optional(
      t.Array(GoogleAppsScriptTypeProcessSchema, {
        description: 'List of processes matching request parameters.',
      }),
    ),
  },
  { description: 'Response with the list of Process resources.' },
)

export const ListUserProcessesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token for the next page of results. If empty, there are no more pages remaining.',
      }),
    ),
    processes: t.Optional(
      t.Array(GoogleAppsScriptTypeProcessSchema, {
        description: 'List of processes matching request parameters.',
      }),
    ),
  },
  { description: 'Response with the list of Process resources.' },
)

export const VersionSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'When the version was created.' })),
    description: t.Optional(t.String({ description: 'The description for this version.' })),
    scriptId: t.Optional(t.String({ description: "The script project's Drive ID." })),
    versionNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The incremental ID that is created by Apps Script when a version is created. This is system assigned number and is immutable once created.',
      }),
    ),
  },
  {
    description:
      'A resource representing a script project version. A version is a "snapshot" of a script project and is similar to a read-only branched release. When creating deployments, the version to use must be specified.',
  },
)

export const ListVersionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The token use to fetch the next page of records. if not exist in the response, that means no more versions to list.',
      }),
    ),
    versions: t.Optional(t.Array(VersionSchema, { description: 'The list of versions.' })),
  },
  { description: 'Response with the list of the versions for the specified script project.' },
)

export const MetricsValueSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({ description: 'Required field indicating the end time of the interval.' }),
    ),
    startTime: t.Optional(
      t.String({ description: 'Required field indicating the start time of the interval.' }),
    ),
    value: t.Optional(t.String({ description: 'Indicates the number of executions counted.' })),
  },
  { description: 'Metrics value that holds number of executions counted.' },
)

export const MetricsSchema = t.Object(
  {
    activeUsers: t.Optional(
      t.Array(MetricsValueSchema, { description: 'Number of active users.' }),
    ),
    failedExecutions: t.Optional(
      t.Array(MetricsValueSchema, { description: 'Number of failed executions.' }),
    ),
    totalExecutions: t.Optional(
      t.Array(MetricsValueSchema, { description: 'Number of total executions.' }),
    ),
  },
  {
    description:
      'Resource containing usage stats for a given script, based on the supplied filter and mask present in the request.',
  },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The status code. For this API, this value either: - 10, indicating a `SCRIPT_TIMEOUT` error, - 3, indicating an `INVALID_ARGUMENT` error, or - 1, indicating a `CANCELLED` execution. ',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'An array that contains a single ExecutionError object that provides information about the nature of the error.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which is in English. Any user-facing error message is localized and sent in the details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      "If a `run` call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains this `Status` object.",
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'This field indicates whether the script execution has completed. A completed execution has a populated `response` field containing the ExecutionResponse from function that was executed.',
      }),
    ),
    error: t.Optional(StatusSchema),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "If the script function returns successfully, this field contains an ExecutionResponse object with the function's return value.",
      }),
    ),
  },
  {
    description:
      "A representation of an execution of an Apps Script function started with run. The execution response does not arrive until the function finishes executing. The maximum execution runtime is listed in the [Apps Script quotas guide](/apps-script/guides/services/quotas#current_limitations). After execution has started, it can have one of four outcomes: - If the script function returns successfully, the response field contains an ExecutionResponse object with the function's return value in the object's `result` field. - If the script function (or Apps Script itself) throws an exception, the error field contains a Status object. The `Status` object's `details` field contains an array with a single ExecutionError object that provides information about the nature of the error. - If the execution has not yet completed, the done field is `false` and the neither the `response` nor `error` fields are present. - If the `run` call itself fails (for example, because of a malformed request or an authorization error), the method returns an HTTP response code in the 4XX range with a different format for the response body. Client libraries automatically convert a 4XX response into an exception class. ",
  },
)

export const ProjectSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'When the script was created.' })),
    creator: t.Optional(GoogleAppsScriptTypeUserSchema),
    lastModifyUser: t.Optional(GoogleAppsScriptTypeUserSchema),
    parentId: t.Optional(
      t.String({
        description:
          "The parent's Drive ID that the script will be attached to. This is usually the ID of a Google Document or Google Sheet. This filed is optional, and if not set, a stand-alone script will be created.",
      }),
    ),
    scriptId: t.Optional(t.String({ description: "The script project's Drive ID." })),
    title: t.Optional(t.String({ description: 'The title for the project.' })),
    updateTime: t.Optional(t.String({ description: 'When the script was last updated.' })),
  },
  { description: 'The script project resource.' },
)

export const UpdateDeploymentRequestSchema = t.Object(
  { deploymentConfig: t.Optional(DeploymentConfigSchema) },
  { description: 'Request with deployment information to update an existing deployment.' },
)
