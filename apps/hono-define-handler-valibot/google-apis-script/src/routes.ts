import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleAppsScriptTypeFunctionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The function name in the script project.')),
      parameters: v.pipe(
        v.array(v.string()),
        v.description('The ordered list of parameter names of the function in the script project.'),
      ),
    }),
  ),
  v.description('Represents a function in a script project.'),
)

export type GoogleAppsScriptTypeFunction = v.InferOutput<typeof GoogleAppsScriptTypeFunctionSchema>

export const GoogleAppsScriptTypeFunctionSetSchema = v.pipe(
  v.partial(
    v.object({
      values: v.pipe(
        v.array(GoogleAppsScriptTypeFunctionSchema),
        v.description('A list of functions composing the set.'),
      ),
    }),
  ),
  v.description('A set of functions. No duplicates are permitted.'),
)

export type GoogleAppsScriptTypeFunctionSet = v.InferOutput<
  typeof GoogleAppsScriptTypeFunctionSetSchema
>

export const GoogleAppsScriptTypeUserSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(v.string(), v.description("The user's domain.")),
      email: v.pipe(v.string(), v.description("The user's identifying email address.")),
      name: v.pipe(v.string(), v.description("The user's display name.")),
      photoUrl: v.pipe(v.string(), v.description("The user's photo.")),
    }),
  ),
  v.description('A simple user profile resource.'),
)

export type GoogleAppsScriptTypeUser = v.InferOutput<typeof GoogleAppsScriptTypeUserSchema>

export const FileSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Creation date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
        ),
      ),
      functionSet: v.pipe(
        GoogleAppsScriptTypeFunctionSetSchema,
        v.description('The defined set of functions in the script file, if any.'),
      ),
      lastModifyUser: v.pipe(
        GoogleAppsScriptTypeUserSchema,
        v.description(
          'The user who modified the file most recently. This read-only field is only visible to users who have WRITER permission for the script project.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the file. The file extension is not part of the file name, which can be identified from the type field.',
        ),
      ),
      source: v.pipe(v.string(), v.description('The file content.')),
      type: v.pipe(
        v.picklist(['ENUM_TYPE_UNSPECIFIED', 'SERVER_JS', 'HTML', 'JSON']),
        v.description('The type of the file.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Last modified date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
        ),
      ),
    }),
  ),
  v.description(
    'An individual file within a script project. A file is a third-party source code created by one or more developers. It can be a server-side JS code, HTML, or a configuration file. Each script project can contain multiple files.',
  ),
)

export type File = v.InferOutput<typeof FileSchema>

export const ContentSchema = v.pipe(
  v.partial(
    v.object({
      files: v.pipe(
        v.array(FileSchema),
        v.description(
          'The list of script project files. One of the files is a script manifest; it must be named "appsscript", must have type of JSON, and include the manifest configurations for the project.',
        ),
      ),
      scriptId: v.pipe(v.string(), v.description("The script project's Drive ID.")),
    }),
  ),
  v.description('The Content resource.'),
)

export type Content = v.InferOutput<typeof ContentSchema>

export const CreateProjectRequestSchema = v.pipe(
  v.partial(
    v.object({
      parentId: v.pipe(
        v.string(),
        v.description(
          'The Drive ID of a parent file that the created script project is bound to. This is usually the ID of a Google Doc, Google Sheet, Google Form, or Google Slides file. If not set, a standalone script project is created.',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title for the project.')),
    }),
  ),
  v.description('Request to create a script project. Request to create a script project.'),
)

export type CreateProjectRequest = v.InferOutput<typeof CreateProjectRequestSchema>

export const DeploymentConfigSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('The description for this deployment.')),
      manifestFileName: v.pipe(
        v.string(),
        v.description('The manifest file name for this deployment.'),
      ),
      scriptId: v.pipe(v.string(), v.description("The script project's Drive ID.")),
      versionNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The version number on which this deployment is based.'),
      ),
    }),
  ),
  v.description('Metadata the defines how a deployment is configured.'),
)

export type DeploymentConfig = v.InferOutput<typeof DeploymentConfigSchema>

export const GoogleAppsScriptTypeAddOnEntryPointSchema = v.pipe(
  v.partial(
    v.object({
      addOnType: v.pipe(
        v.picklist(['UNKNOWN_ADDON_TYPE', 'GMAIL', 'DATA_STUDIO']),
        v.description("The add-on's required list of supported container types."),
      ),
      description: v.pipe(v.string(), v.description("The add-on's optional description.")),
      helpUrl: v.pipe(v.string(), v.description("The add-on's optional help URL.")),
      postInstallTipUrl: v.pipe(
        v.string(),
        v.description("The add-on's required post install tip URL."),
      ),
      reportIssueUrl: v.pipe(v.string(), v.description("The add-on's optional report issue URL.")),
      title: v.pipe(v.string(), v.description("The add-on's required title.")),
    }),
  ),
  v.description('An add-on entry point.'),
)

export type GoogleAppsScriptTypeAddOnEntryPoint = v.InferOutput<
  typeof GoogleAppsScriptTypeAddOnEntryPointSchema
>

export const GoogleAppsScriptTypeExecutionApiConfigSchema = v.pipe(
  v.partial(
    v.object({
      access: v.pipe(
        v.picklist(['UNKNOWN_ACCESS', 'MYSELF', 'DOMAIN', 'ANYONE', 'ANYONE_ANONYMOUS']),
        v.description('Who has permission to run the API executable.'),
      ),
    }),
  ),
  v.description('API executable entry point configuration.'),
)

export type GoogleAppsScriptTypeExecutionApiConfig = v.InferOutput<
  typeof GoogleAppsScriptTypeExecutionApiConfigSchema
>

export const GoogleAppsScriptTypeExecutionApiEntryPointSchema = v.pipe(
  v.partial(
    v.object({
      entryPointConfig: v.pipe(
        GoogleAppsScriptTypeExecutionApiConfigSchema,
        v.description("The entry point's configuration."),
      ),
    }),
  ),
  v.description('An API executable entry point.'),
)

export type GoogleAppsScriptTypeExecutionApiEntryPoint = v.InferOutput<
  typeof GoogleAppsScriptTypeExecutionApiEntryPointSchema
>

export const GoogleAppsScriptTypeWebAppConfigSchema = v.pipe(
  v.partial(
    v.object({
      access: v.pipe(
        v.picklist(['UNKNOWN_ACCESS', 'MYSELF', 'DOMAIN', 'ANYONE', 'ANYONE_ANONYMOUS']),
        v.description('Who has permission to run the web app.'),
      ),
      executeAs: v.pipe(
        v.picklist(['UNKNOWN_EXECUTE_AS', 'USER_ACCESSING', 'USER_DEPLOYING']),
        v.description('Who to execute the web app as.'),
      ),
    }),
  ),
  v.description('Web app entry point configuration.'),
)

export type GoogleAppsScriptTypeWebAppConfig = v.InferOutput<
  typeof GoogleAppsScriptTypeWebAppConfigSchema
>

export const GoogleAppsScriptTypeWebAppEntryPointSchema = v.pipe(
  v.partial(
    v.object({
      entryPointConfig: v.pipe(
        GoogleAppsScriptTypeWebAppConfigSchema,
        v.description("The entry point's configuration."),
      ),
      url: v.pipe(v.string(), v.description('The URL for the web application.')),
    }),
  ),
  v.description('A web application entry point.'),
)

export type GoogleAppsScriptTypeWebAppEntryPoint = v.InferOutput<
  typeof GoogleAppsScriptTypeWebAppEntryPointSchema
>

export const EntryPointSchema = v.pipe(
  v.partial(
    v.object({
      addOn: v.pipe(GoogleAppsScriptTypeAddOnEntryPointSchema, v.description('Add-on properties.')),
      entryPointType: v.pipe(
        v.picklist(['ENTRY_POINT_TYPE_UNSPECIFIED', 'WEB_APP', 'EXECUTION_API', 'ADD_ON']),
        v.description('The type of the entry point.'),
      ),
      executionApi: v.pipe(
        GoogleAppsScriptTypeExecutionApiEntryPointSchema,
        v.description('An entry point specification for Apps Script API execution calls.'),
      ),
      webApp: v.pipe(
        GoogleAppsScriptTypeWebAppEntryPointSchema,
        v.description('An entry point specification for web apps.'),
      ),
    }),
  ),
  v.description('A configuration that defines how a deployment is accessed externally.'),
)

export type EntryPoint = v.InferOutput<typeof EntryPointSchema>

export const DeploymentSchema = v.pipe(
  v.partial(
    v.object({
      deploymentConfig: v.pipe(
        DeploymentConfigSchema,
        v.description('The deployment configuration.'),
      ),
      deploymentId: v.pipe(v.string(), v.description('The deployment ID for this deployment.')),
      entryPoints: v.pipe(
        v.array(EntryPointSchema),
        v.description("The deployment's entry points."),
      ),
      updateTime: v.pipe(v.string(), v.description('Last modified date time stamp.')),
    }),
  ),
  v.description('Representation of a single script deployment.'),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

type ValueType = {
  boolValue?: boolean | undefined
  bytesValue?: string | undefined
  dateValue?: string | undefined
  listValue?: v.InferOutput<typeof ListValueSchema> | undefined
  nullValue?: 'NULL_VALUE' | undefined
  numberValue?: number | undefined
  protoValue?: { [key: string]: { [key: string]: unknown } } | undefined
  stringValue?: string | undefined
  structValue?: v.InferOutput<typeof StructSchema> | undefined
}

export const ValueSchema: v.GenericSchema<ValueType> = v.pipe(
  v.partial(
    v.object({
      boolValue: v.pipe(v.boolean(), v.description('Represents a boolean value.')),
      bytesValue: v.pipe(v.string(), v.description('Represents raw byte values.')),
      dateValue: v.pipe(v.string(), v.description('Represents a date in ms since the epoch.')),
      listValue: v.pipe(
        v.lazy(() => ListValueSchema),
        v.description('Represents a repeated `Value`.'),
      ),
      nullValue: v.pipe(v.literal('NULL_VALUE'), v.description('Represents a null value.')),
      numberValue: v.pipe(v.number(), v.description('Represents a double value.')),
      protoValue: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('Represents a structured proto value.'),
      ),
      stringValue: v.pipe(v.string(), v.description('Represents a string value.')),
      structValue: v.pipe(
        v.lazy(() => StructSchema),
        v.description('Represents a structured value.'),
      ),
    }),
  ),
  v.description(
    '`Value` represents a dynamically typed value which is the outcome of an executed script.',
  ),
)

export type Value = v.InferOutput<typeof ValueSchema>

type ListValueType = { values?: v.InferOutput<typeof ValueSchema>[] | undefined }

export const ListValueSchema: v.GenericSchema<ListValueType> = v.pipe(
  v.partial(
    v.object({
      values: v.pipe(
        v.array(v.lazy(() => ValueSchema)),
        v.description('Repeated field of dynamically typed values.'),
      ),
    }),
  ),
  v.description('`ListValue` is a wrapper around a repeated field of values.'),
)

export type ListValue = v.InferOutput<typeof ListValueSchema>

type StructType = { fields?: { [key: string]: v.InferOutput<typeof ValueSchema> } | undefined }

export const StructSchema: v.GenericSchema<StructType> = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.record(
          v.string(),
          v.lazy(() => ValueSchema),
        ),
        v.description('Unordered map of dynamically typed values.'),
      ),
    }),
  ),
  v.description(
    '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
  ),
)

export type Struct = v.InferOutput<typeof StructSchema>

export const ScriptExecutionResultSchema = v.pipe(
  v.partial(
    v.object({
      returnValue: v.pipe(ValueSchema, v.description('The returned value of the execution.')),
    }),
  ),
  v.description('The result of an execution.'),
)

export type ScriptExecutionResult = v.InferOutput<typeof ScriptExecutionResultSchema>

export const ExecuteStreamResponseSchema = v.pipe(
  v.partial(
    v.object({
      result: v.pipe(ScriptExecutionResultSchema, v.description('The result of the execution.')),
    }),
  ),
  v.description('The response for executing or debugging a function in an Apps Script project.'),
)

export type ExecuteStreamResponse = v.InferOutput<typeof ExecuteStreamResponseSchema>

export const ScriptStackTraceElementSchema = v.pipe(
  v.partial(
    v.object({
      function: v.pipe(v.string(), v.description('The name of the function that failed.')),
      lineNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The line number where the script failed.'),
      ),
    }),
  ),
  v.description('A stack trace through the script that shows where the execution failed.'),
)

export type ScriptStackTraceElement = v.InferOutput<typeof ScriptStackTraceElementSchema>

export const ExecutionErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorMessage: v.pipe(
        v.string(),
        v.description(
          "The error message thrown by Apps Script, usually localized into the user's language.",
        ),
      ),
      errorType: v.pipe(
        v.string(),
        v.description(
          'The error type, for example `TypeError` or `ReferenceError`. If the error type is unavailable, this field is not included.',
        ),
      ),
      scriptStackTraceElements: v.pipe(
        v.array(ScriptStackTraceElementSchema),
        v.description(
          'An array of objects that provide a stack trace through the script to show where the execution failed, with the deepest call first.',
        ),
      ),
    }),
  ),
  v.description(
    "An object that provides information about the nature of an error resulting from an attempted execution of a script function using the Apps Script API. If a run call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains a Status object. The `Status` object's `details` field contains an array with a single one of these `ExecutionError` objects.",
  ),
)

export type ExecutionError = v.InferOutput<typeof ExecutionErrorSchema>

export const ExecutionRequestSchema = v.pipe(
  v.partial(
    v.object({
      devMode: v.pipe(
        v.boolean(),
        v.description(
          'If `true` and the user is an owner of the script, the script runs at the most recently saved version rather than the version deployed for use with the Apps Script API. Optional; default is `false`.',
        ),
      ),
      function: v.pipe(
        v.string(),
        v.description(
          'The name of the function to execute in the given script. The name does not include parentheses or parameters. It can reference a function in an included library such as `Library.libFunction1`.',
        ),
      ),
      parameters: v.pipe(
        v.array(v.any()),
        v.description(
          'The parameters to be passed to the function being executed. The object type for each parameter should match the expected type in Apps Script. Parameters cannot be Apps Script-specific object types (such as a `Document` or a `Calendar`); they can only be primitive types such as `string`, `number`, `array`, `object`, or `boolean`. Optional.',
        ),
      ),
      sessionState: v.pipe(
        v.string(),
        v.description(
          '*Deprecated*. For use with Android add-ons only. An ID that represents the user\'s current session in the Android app for Google Docs or Sheets, included as extra data in the [Intent](https://developer.android.com/guide/components/intents-filters.html) that launches the add-on. When an Android add-on is run with a session state, it gains the privileges of a [bound](https://developers.google.com/apps-script/guides/bound) script—that is, it can access information like the user\'s current cursor position (in Docs) or selected cell (in Sheets). To retrieve the state, call `Intent.getStringExtra("com.google.android.apps.docs.addons.SessionState")`. Optional.',
        ),
      ),
    }),
  ),
  v.description(
    'A request to run the function in a script. The script is identified by the specified `script_id`. Executing a function on a script returns results based on the implementation of the script.',
  ),
)

export type ExecutionRequest = v.InferOutput<typeof ExecutionRequestSchema>

export const ExecutionResponseSchema = v.pipe(
  v.partial(
    v.object({
      result: v.pipe(
        v.any(),
        v.description(
          'The return value of the script function. The type matches the object type returned in Apps Script. Functions called using the Apps Script API cannot return Apps Script-specific objects (such as a `Document` or a `Calendar`); they can only return primitive types such as a `string`, `number`, `array`, `object`, or `boolean`.',
        ),
      ),
    }),
  ),
  v.description(
    "An object that provides the return value of a function executed using the Apps Script API. If the script function returns successfully, the response body's response field contains this `ExecutionResponse` object.",
  ),
)

export type ExecutionResponse = v.InferOutput<typeof ExecutionResponseSchema>

export const GoogleAppsScriptTypeProcessSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(v.string(), v.description('Duration the execution spent executing.')),
      functionName: v.pipe(
        v.string(),
        v.description('Name of the function the started the execution.'),
      ),
      processStatus: v.pipe(
        v.picklist([
          'PROCESS_STATUS_UNSPECIFIED',
          'RUNNING',
          'PAUSED',
          'COMPLETED',
          'CANCELED',
          'FAILED',
          'TIMED_OUT',
          'UNKNOWN',
          'DELAYED',
        ]),
        v.description('The executions status.'),
      ),
      processType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The executions type.'),
      ),
      projectName: v.pipe(v.string(), v.description('Name of the script being executed.')),
      startTime: v.pipe(v.string(), v.description('Time the execution started.')),
      userAccessLevel: v.pipe(
        v.picklist(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER']),
        v.description('The executing users access level to the script.'),
      ),
    }),
  ),
  v.description(
    'Representation of a single script process execution that was started from the script editor, a trigger, an application, or using the Apps Script API. This is distinct from the `Operation` resource, which only represents executions started via the Apps Script API.',
  ),
)

export type GoogleAppsScriptTypeProcess = v.InferOutput<typeof GoogleAppsScriptTypeProcessSchema>

export const ListDeploymentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      deployments: v.pipe(v.array(DeploymentSchema), v.description('The list of deployments.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token that can be used in the next call to get the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response with the list of deployments for the specified Apps Script project.'),
)

export type ListDeploymentsResponse = v.InferOutput<typeof ListDeploymentsResponseSchema>

export const ListScriptProcessesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token for the next page of results. If empty, there are no more pages remaining.',
        ),
      ),
      processes: v.pipe(
        v.array(GoogleAppsScriptTypeProcessSchema),
        v.description('List of processes matching request parameters.'),
      ),
    }),
  ),
  v.description('Response with the list of Process resources.'),
)

export type ListScriptProcessesResponse = v.InferOutput<typeof ListScriptProcessesResponseSchema>

export const ListUserProcessesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token for the next page of results. If empty, there are no more pages remaining.',
        ),
      ),
      processes: v.pipe(
        v.array(GoogleAppsScriptTypeProcessSchema),
        v.description('List of processes matching request parameters.'),
      ),
    }),
  ),
  v.description('Response with the list of Process resources.'),
)

export type ListUserProcessesResponse = v.InferOutput<typeof ListUserProcessesResponseSchema>

export const VersionSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('When the version was created.')),
      description: v.pipe(v.string(), v.description('The description for this version.')),
      scriptId: v.pipe(v.string(), v.description("The script project's Drive ID.")),
      versionNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The incremental ID that is created by Apps Script when a version is created. This is system assigned number and is immutable once created.',
        ),
      ),
    }),
  ),
  v.description(
    'A resource representing a script project version. A version is a "snapshot" of a script project and is similar to a read-only branched release. When creating deployments, the version to use must be specified.',
  ),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ListVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The token use to fetch the next page of records. if not exist in the response, that means no more versions to list.',
        ),
      ),
      versions: v.pipe(v.array(VersionSchema), v.description('The list of versions.')),
    }),
  ),
  v.description('Response with the list of the versions for the specified script project.'),
)

export type ListVersionsResponse = v.InferOutput<typeof ListVersionsResponseSchema>

export const MetricsValueSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('Required field indicating the end time of the interval.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Required field indicating the start time of the interval.'),
      ),
      value: v.pipe(v.string(), v.description('Indicates the number of executions counted.')),
    }),
  ),
  v.description('Metrics value that holds number of executions counted.'),
)

export type MetricsValue = v.InferOutput<typeof MetricsValueSchema>

export const MetricsSchema = v.pipe(
  v.partial(
    v.object({
      activeUsers: v.pipe(v.array(MetricsValueSchema), v.description('Number of active users.')),
      failedExecutions: v.pipe(
        v.array(MetricsValueSchema),
        v.description('Number of failed executions.'),
      ),
      totalExecutions: v.pipe(
        v.array(MetricsValueSchema),
        v.description('Number of total executions.'),
      ),
    }),
  ),
  v.description(
    'Resource containing usage stats for a given script, based on the supplied filter and mask present in the request.',
  ),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The status code. For this API, this value either: - 10, indicating a `SCRIPT_TIMEOUT` error, - 3, indicating an `INVALID_ARGUMENT` error, or - 1, indicating a `CANCELLED` execution. ',
        ),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'An array that contains a single ExecutionError object that provides information about the nature of the error.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which is in English. Any user-facing error message is localized and sent in the details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    "If a `run` call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains this `Status` object.",
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'This field indicates whether the script execution has completed. A completed execution has a populated `response` field containing the ExecutionResponse from function that was executed.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description(
          "If a `run` call succeeds but the script function (or Apps Script itself) throws an exception, this field contains a Status object. The `Status` object's `details` field contains an array with a single ExecutionError object that provides information about the nature of the error.",
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          "If the script function returns successfully, this field contains an ExecutionResponse object with the function's return value.",
        ),
      ),
    }),
  ),
  v.description(
    "A representation of an execution of an Apps Script function started with run. The execution response does not arrive until the function finishes executing. The maximum execution runtime is listed in the [Apps Script quotas guide](/apps-script/guides/services/quotas#current_limitations). After execution has started, it can have one of four outcomes: - If the script function returns successfully, the response field contains an ExecutionResponse object with the function's return value in the object's `result` field. - If the script function (or Apps Script itself) throws an exception, the error field contains a Status object. The `Status` object's `details` field contains an array with a single ExecutionError object that provides information about the nature of the error. - If the execution has not yet completed, the done field is `false` and the neither the `response` nor `error` fields are present. - If the `run` call itself fails (for example, because of a malformed request or an authorization error), the method returns an HTTP response code in the 4XX range with a different format for the response body. Client libraries automatically convert a 4XX response into an exception class. ",
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('When the script was created.')),
      creator: v.pipe(
        GoogleAppsScriptTypeUserSchema,
        v.description('User who originally created the script.'),
      ),
      lastModifyUser: v.pipe(
        GoogleAppsScriptTypeUserSchema,
        v.description('User who last modified the script.'),
      ),
      parentId: v.pipe(
        v.string(),
        v.description(
          "The parent's Drive ID that the script will be attached to. This is usually the ID of a Google Document or Google Sheet. This filed is optional, and if not set, a stand-alone script will be created.",
        ),
      ),
      scriptId: v.pipe(v.string(), v.description("The script project's Drive ID.")),
      title: v.pipe(v.string(), v.description('The title for the project.')),
      updateTime: v.pipe(v.string(), v.description('When the script was last updated.')),
    }),
  ),
  v.description('The script project resource.'),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const UpdateDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      deploymentConfig: v.pipe(
        DeploymentConfigSchema,
        v.description('The deployment configuration.'),
      ),
    }),
  ),
  v.description('Request with deployment information to update an existing deployment.'),
)

export type UpdateDeploymentRequest = v.InferOutput<typeof UpdateDeploymentRequestSchema>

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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      'userProcessFilter.deploymentId': v.string(),
      'userProcessFilter.endTime': v.string(),
      'userProcessFilter.functionName': v.string(),
      'userProcessFilter.projectName': v.string(),
      'userProcessFilter.scriptId': v.string(),
      'userProcessFilter.startTime': v.string(),
      'userProcessFilter.statuses': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'PROCESS_STATUS_UNSPECIFIED',
            'RUNNING',
            'PAUSED',
            'COMPLETED',
            'CANCELED',
            'FAILED',
            'TIMED_OUT',
            'UNKNOWN',
            'DELAYED',
          ]),
        ),
      ),
      'userProcessFilter.types': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'userProcessFilter.userAccessLevels': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER'])),
      ),
    }),
  ),
  response: ListUserProcessesResponseSchema,
})

export const getV1ProcessesListScriptProcessesHandler = defineHandler({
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      scriptId: v.string(),
      'scriptProcessFilter.deploymentId': v.string(),
      'scriptProcessFilter.endTime': v.string(),
      'scriptProcessFilter.functionName': v.string(),
      'scriptProcessFilter.startTime': v.string(),
      'scriptProcessFilter.statuses': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'PROCESS_STATUS_UNSPECIFIED',
            'RUNNING',
            'PAUSED',
            'COMPLETED',
            'CANCELED',
            'FAILED',
            'TIMED_OUT',
            'UNKNOWN',
            'DELAYED',
          ]),
        ),
      ),
      'scriptProcessFilter.types': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'scriptProcessFilter.userAccessLevels': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER'])),
      ),
    }),
  ),
  response: ListScriptProcessesResponseSchema,
})

export const postV1ProjectsHandler = defineHandler({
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
  json: CreateProjectRequestSchema,
  response: ProjectSchema,
})

export const getV1ProjectsScriptIdHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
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
  response: ProjectSchema,
})

export const getV1ProjectsScriptIdContentHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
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
      versionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ContentSchema,
})

export const putV1ProjectsScriptIdContentHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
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
  json: ContentSchema,
  response: ContentSchema,
})

export const getV1ProjectsScriptIdDeploymentsHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListDeploymentsResponseSchema,
})

export const postV1ProjectsScriptIdDeploymentsHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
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
  json: DeploymentConfigSchema,
  response: DeploymentSchema,
})

export const getV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ scriptId: v.string(), deploymentId: v.string() }),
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
  response: DeploymentSchema,
})

export const putV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ scriptId: v.string(), deploymentId: v.string() }),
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
  json: UpdateDeploymentRequestSchema,
  response: DeploymentSchema,
})

export const deleteV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ scriptId: v.string(), deploymentId: v.string() }),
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
  response: EmptySchema,
})

export const getV1ProjectsScriptIdMetricsHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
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
      'metricsFilter.deploymentId': v.string(),
      metricsGranularity: v.picklist(['UNSPECIFIED_GRANULARITY', 'WEEKLY', 'DAILY']),
    }),
  ),
  response: MetricsSchema,
})

export const getV1ProjectsScriptIdVersionsHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListVersionsResponseSchema,
})

export const postV1ProjectsScriptIdVersionsHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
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
  json: VersionSchema,
  response: VersionSchema,
})

export const getV1ProjectsScriptIdVersionsVersionNumberHandler = defineHandler({
  param: v.object({
    scriptId: v.string(),
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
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
  response: VersionSchema,
})

export const postV1ScriptsScriptIdRunHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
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
  json: ExecutionRequestSchema,
  response: OperationSchema,
})
