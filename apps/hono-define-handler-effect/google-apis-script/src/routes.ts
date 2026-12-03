import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleAppsScriptTypeFunctionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The function name in the script project.' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The ordered list of parameter names of the function in the script project.',
    }),
  ),
}).annotate({ description: 'Represents a function in a script project.' })

export type GoogleAppsScriptTypeFunction = Schema.Schema.Type<
  typeof GoogleAppsScriptTypeFunctionSchema
>

export const GoogleAppsScriptTypeFunctionSetSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(GoogleAppsScriptTypeFunctionSchema).annotate({
      description: 'A list of functions composing the set.',
    }),
  ),
}).annotate({ description: 'A set of functions. No duplicates are permitted.' })

export type GoogleAppsScriptTypeFunctionSet = Schema.Schema.Type<
  typeof GoogleAppsScriptTypeFunctionSetSchema
>

export const GoogleAppsScriptTypeUserSchema = Schema.Struct({
  domain: Schema.optionalKey(Schema.String.annotate({ description: "The user's domain." })),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's identifying email address." }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The user's display name." })),
  photoUrl: Schema.optionalKey(Schema.String.annotate({ description: "The user's photo." })),
}).annotate({ description: 'A simple user profile resource.' })

export type GoogleAppsScriptTypeUser = Schema.Schema.Type<typeof GoogleAppsScriptTypeUserSchema>

export const FileSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Creation date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
    }),
  ),
  functionSet: Schema.optionalKey(
    GoogleAppsScriptTypeFunctionSetSchema.annotate({
      description: 'The defined set of functions in the script file, if any.',
    }),
  ),
  lastModifyUser: Schema.optionalKey(
    GoogleAppsScriptTypeUserSchema.annotate({
      description:
        'The user who modified the file most recently. This read-only field is only visible to users who have WRITER permission for the script project.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the file. The file extension is not part of the file name, which can be identified from the type field.',
    }),
  ),
  source: Schema.optionalKey(Schema.String.annotate({ description: 'The file content.' })),
  type: Schema.optionalKey(
    Schema.Literals(['ENUM_TYPE_UNSPECIFIED', 'SERVER_JS', 'HTML', 'JSON']).annotate({
      description: 'The type of the file.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last modified date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
    }),
  ),
}).annotate({
  description:
    'An individual file within a script project. A file is a third-party source code created by one or more developers. It can be a server-side JS code, HTML, or a configuration file. Each script project can contain multiple files.',
})

export type File = Schema.Schema.Type<typeof FileSchema>

export const ContentSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(FileSchema).annotate({
      description:
        'The list of script project files. One of the files is a script manifest; it must be named "appsscript", must have type of JSON, and include the manifest configurations for the project.',
    }),
  ),
  scriptId: Schema.optionalKey(
    Schema.String.annotate({ description: "The script project's Drive ID." }),
  ),
}).annotate({ description: 'The Content resource.' })

export type Content = Schema.Schema.Type<typeof ContentSchema>

export const CreateProjectRequestSchema = Schema.Struct({
  parentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Drive ID of a parent file that the created script project is bound to. This is usually the ID of a Google Doc, Google Sheet, Google Form, or Google Slides file. If not set, a standalone script project is created.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title for the project.' })),
}).annotate({
  description: 'Request to create a script project. Request to create a script project.',
})

export type CreateProjectRequest = Schema.Schema.Type<typeof CreateProjectRequestSchema>

export const DeploymentConfigSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description for this deployment.' }),
  ),
  manifestFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The manifest file name for this deployment.' }),
  ),
  scriptId: Schema.optionalKey(
    Schema.String.annotate({ description: "The script project's Drive ID." }),
  ),
  versionNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The version number on which this deployment is based.',
    }),
  ),
}).annotate({ description: 'Metadata the defines how a deployment is configured.' })

export type DeploymentConfig = Schema.Schema.Type<typeof DeploymentConfigSchema>

export const GoogleAppsScriptTypeAddOnEntryPointSchema = Schema.Struct({
  addOnType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_ADDON_TYPE', 'GMAIL', 'DATA_STUDIO']).annotate({
      description: "The add-on's required list of supported container types.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The add-on's optional description." }),
  ),
  helpUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The add-on's optional help URL." }),
  ),
  postInstallTipUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The add-on's required post install tip URL." }),
  ),
  reportIssueUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "The add-on's optional report issue URL." }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: "The add-on's required title." }),
  ),
}).annotate({ description: 'An add-on entry point.' })

export type GoogleAppsScriptTypeAddOnEntryPoint = Schema.Schema.Type<
  typeof GoogleAppsScriptTypeAddOnEntryPointSchema
>

export const GoogleAppsScriptTypeExecutionApiConfigSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_ACCESS', 'MYSELF', 'DOMAIN', 'ANYONE', 'ANYONE_ANONYMOUS']).annotate({
      description: 'Who has permission to run the API executable.',
    }),
  ),
}).annotate({ description: 'API executable entry point configuration.' })

export type GoogleAppsScriptTypeExecutionApiConfig = Schema.Schema.Type<
  typeof GoogleAppsScriptTypeExecutionApiConfigSchema
>

export const GoogleAppsScriptTypeExecutionApiEntryPointSchema = Schema.Struct({
  entryPointConfig: Schema.optionalKey(
    GoogleAppsScriptTypeExecutionApiConfigSchema.annotate({
      description: "The entry point's configuration.",
    }),
  ),
}).annotate({ description: 'An API executable entry point.' })

export type GoogleAppsScriptTypeExecutionApiEntryPoint = Schema.Schema.Type<
  typeof GoogleAppsScriptTypeExecutionApiEntryPointSchema
>

export const GoogleAppsScriptTypeWebAppConfigSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_ACCESS', 'MYSELF', 'DOMAIN', 'ANYONE', 'ANYONE_ANONYMOUS']).annotate({
      description: 'Who has permission to run the web app.',
    }),
  ),
  executeAs: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_EXECUTE_AS', 'USER_ACCESSING', 'USER_DEPLOYING']).annotate({
      description: 'Who to execute the web app as.',
    }),
  ),
}).annotate({ description: 'Web app entry point configuration.' })

export type GoogleAppsScriptTypeWebAppConfig = Schema.Schema.Type<
  typeof GoogleAppsScriptTypeWebAppConfigSchema
>

export const GoogleAppsScriptTypeWebAppEntryPointSchema = Schema.Struct({
  entryPointConfig: Schema.optionalKey(
    GoogleAppsScriptTypeWebAppConfigSchema.annotate({
      description: "The entry point's configuration.",
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL for the web application.' }),
  ),
}).annotate({ description: 'A web application entry point.' })

export type GoogleAppsScriptTypeWebAppEntryPoint = Schema.Schema.Type<
  typeof GoogleAppsScriptTypeWebAppEntryPointSchema
>

export const EntryPointSchema = Schema.Struct({
  addOn: Schema.optionalKey(
    GoogleAppsScriptTypeAddOnEntryPointSchema.annotate({ description: 'Add-on properties.' }),
  ),
  entryPointType: Schema.optionalKey(
    Schema.Literals([
      'ENTRY_POINT_TYPE_UNSPECIFIED',
      'WEB_APP',
      'EXECUTION_API',
      'ADD_ON',
    ]).annotate({ description: 'The type of the entry point.' }),
  ),
  executionApi: Schema.optionalKey(
    GoogleAppsScriptTypeExecutionApiEntryPointSchema.annotate({
      description: 'An entry point specification for Apps Script API execution calls.',
    }),
  ),
  webApp: Schema.optionalKey(
    GoogleAppsScriptTypeWebAppEntryPointSchema.annotate({
      description: 'An entry point specification for web apps.',
    }),
  ),
}).annotate({
  description: 'A configuration that defines how a deployment is accessed externally.',
})

export type EntryPoint = Schema.Schema.Type<typeof EntryPointSchema>

export const DeploymentSchema = Schema.Struct({
  deploymentConfig: Schema.optionalKey(
    DeploymentConfigSchema.annotate({ description: 'The deployment configuration.' }),
  ),
  deploymentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The deployment ID for this deployment.' }),
  ),
  entryPoints: Schema.optionalKey(
    Schema.Array(EntryPointSchema).annotate({ description: "The deployment's entry points." }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last modified date time stamp.' }),
  ),
}).annotate({ description: 'Representation of a single script deployment.' })

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

type ValueType = {
  boolValue?: boolean
  bytesValue?: string
  dateValue?: string
  listValue?: Schema.Schema.Type<typeof ListValueSchema>
  nullValue?: 'NULL_VALUE'
  numberValue?: number
  protoValue?: { [key: string]: { [key: string]: unknown } }
  stringValue?: string
  structValue?: Schema.Schema.Type<typeof StructSchema>
}

export const ValueSchema: Schema.Codec<ValueType, unknown> = Schema.Struct({
  boolValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Represents a boolean value.' }),
  ),
  bytesValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents raw byte values.' }),
  ),
  dateValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents a date in ms since the epoch.' }),
  ),
  listValue: Schema.optionalKey(
    Schema.suspend(() => ListValueSchema).annotate({
      description: 'Represents a repeated `Value`.',
    }),
  ),
  nullValue: Schema.optionalKey(
    Schema.Literal('NULL_VALUE').annotate({ description: 'Represents a null value.' }),
  ),
  numberValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Represents a double value.' }),
  ),
  protoValue: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'Represents a structured proto value.' }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents a string value.' }),
  ),
  structValue: Schema.optionalKey(
    Schema.suspend(() => StructSchema).annotate({ description: 'Represents a structured value.' }),
  ),
}).annotate({
  description:
    '`Value` represents a dynamically typed value which is the outcome of an executed script.',
})

export type Value = Schema.Schema.Type<typeof ValueSchema>

type ListValueType = { values?: readonly Schema.Schema.Type<typeof ValueSchema>[] }

export const ListValueSchema: Schema.Codec<ListValueType, unknown> = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ValueSchema)).annotate({
      description: 'Repeated field of dynamically typed values.',
    }),
  ),
}).annotate({ description: '`ListValue` is a wrapper around a repeated field of values.' })

export type ListValue = Schema.Schema.Type<typeof ListValueSchema>

type StructType = { fields?: { [key: string]: Schema.Schema.Type<typeof ValueSchema> } }

export const StructSchema: Schema.Codec<StructType, unknown> = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => ValueSchema),
    ).annotate({ description: 'Unordered map of dynamically typed values.' }),
  ),
}).annotate({
  description:
    '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
})

export type Struct = Schema.Schema.Type<typeof StructSchema>

export const ScriptExecutionResultSchema = Schema.Struct({
  returnValue: Schema.optionalKey(
    ValueSchema.annotate({ description: 'The returned value of the execution.' }),
  ),
}).annotate({ description: 'The result of an execution.' })

export type ScriptExecutionResult = Schema.Schema.Type<typeof ScriptExecutionResultSchema>

export const ExecuteStreamResponseSchema = Schema.Struct({
  result: Schema.optionalKey(
    ScriptExecutionResultSchema.annotate({ description: 'The result of the execution.' }),
  ),
}).annotate({
  description: 'The response for executing or debugging a function in an Apps Script project.',
})

export type ExecuteStreamResponse = Schema.Schema.Type<typeof ExecuteStreamResponseSchema>

export const ScriptStackTraceElementSchema = Schema.Struct({
  function: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the function that failed.' }),
  ),
  lineNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The line number where the script failed.',
    }),
  ),
}).annotate({
  description: 'A stack trace through the script that shows where the execution failed.',
})

export type ScriptStackTraceElement = Schema.Schema.Type<typeof ScriptStackTraceElementSchema>

export const ExecutionErrorSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The error message thrown by Apps Script, usually localized into the user's language.",
    }),
  ),
  errorType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The error type, for example `TypeError` or `ReferenceError`. If the error type is unavailable, this field is not included.',
    }),
  ),
  scriptStackTraceElements: Schema.optionalKey(
    Schema.Array(ScriptStackTraceElementSchema).annotate({
      description:
        'An array of objects that provide a stack trace through the script to show where the execution failed, with the deepest call first.',
    }),
  ),
}).annotate({
  description:
    "An object that provides information about the nature of an error resulting from an attempted execution of a script function using the Apps Script API. If a run call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains a Status object. The `Status` object's `details` field contains an array with a single one of these `ExecutionError` objects.",
})

export type ExecutionError = Schema.Schema.Type<typeof ExecutionErrorSchema>

export const ExecutionRequestSchema = Schema.Struct({
  devMode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `true` and the user is an owner of the script, the script runs at the most recently saved version rather than the version deployed for use with the Apps Script API. Optional; default is `false`.',
    }),
  ),
  function: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the function to execute in the given script. The name does not include parentheses or parameters. It can reference a function in an included library such as `Library.libFunction1`.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'The parameters to be passed to the function being executed. The object type for each parameter should match the expected type in Apps Script. Parameters cannot be Apps Script-specific object types (such as a `Document` or a `Calendar`); they can only be primitive types such as `string`, `number`, `array`, `object`, or `boolean`. Optional.',
    }),
  ),
  sessionState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Deprecated*. For use with Android add-ons only. An ID that represents the user\'s current session in the Android app for Google Docs or Sheets, included as extra data in the [Intent](https://developer.android.com/guide/components/intents-filters.html) that launches the add-on. When an Android add-on is run with a session state, it gains the privileges of a [bound](https://developers.google.com/apps-script/guides/bound) script—that is, it can access information like the user\'s current cursor position (in Docs) or selected cell (in Sheets). To retrieve the state, call `Intent.getStringExtra("com.google.android.apps.docs.addons.SessionState")`. Optional.',
    }),
  ),
}).annotate({
  description:
    'A request to run the function in a script. The script is identified by the specified `script_id`. Executing a function on a script returns results based on the implementation of the script.',
})

export type ExecutionRequest = Schema.Schema.Type<typeof ExecutionRequestSchema>

export const ExecutionResponseSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The return value of the script function. The type matches the object type returned in Apps Script. Functions called using the Apps Script API cannot return Apps Script-specific objects (such as a `Document` or a `Calendar`); they can only return primitive types such as a `string`, `number`, `array`, `object`, or `boolean`.',
    }),
  ),
}).annotate({
  description:
    "An object that provides the return value of a function executed using the Apps Script API. If the script function returns successfully, the response body's response field contains this `ExecutionResponse` object.",
})

export type ExecutionResponse = Schema.Schema.Type<typeof ExecutionResponseSchema>

export const GoogleAppsScriptTypeProcessSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Duration the execution spent executing.' }),
  ),
  functionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the function the started the execution.' }),
  ),
  processStatus: Schema.optionalKey(
    Schema.Literals([
      'PROCESS_STATUS_UNSPECIFIED',
      'RUNNING',
      'PAUSED',
      'COMPLETED',
      'CANCELED',
      'FAILED',
      'TIMED_OUT',
      'UNKNOWN',
      'DELAYED',
    ]).annotate({ description: 'The executions status.' }),
  ),
  processType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The executions type.' }),
  ),
  projectName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the script being executed.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the execution started.' }),
  ),
  userAccessLevel: Schema.optionalKey(
    Schema.Literals(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER']).annotate({
      description: 'The executing users access level to the script.',
    }),
  ),
}).annotate({
  description:
    'Representation of a single script process execution that was started from the script editor, a trigger, an application, or using the Apps Script API. This is distinct from the `Operation` resource, which only represents executions started via the Apps Script API.',
})

export type GoogleAppsScriptTypeProcess = Schema.Schema.Type<
  typeof GoogleAppsScriptTypeProcessSchema
>

export const ListDeploymentsResponseSchema = Schema.Struct({
  deployments: Schema.optionalKey(
    Schema.Array(DeploymentSchema).annotate({ description: 'The list of deployments.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token that can be used in the next call to get the next page of results.',
    }),
  ),
}).annotate({
  description: 'Response with the list of deployments for the specified Apps Script project.',
})

export type ListDeploymentsResponse = Schema.Schema.Type<typeof ListDeploymentsResponseSchema>

export const ListScriptProcessesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token for the next page of results. If empty, there are no more pages remaining.',
    }),
  ),
  processes: Schema.optionalKey(
    Schema.Array(GoogleAppsScriptTypeProcessSchema).annotate({
      description: 'List of processes matching request parameters.',
    }),
  ),
}).annotate({ description: 'Response with the list of Process resources.' })

export type ListScriptProcessesResponse = Schema.Schema.Type<
  typeof ListScriptProcessesResponseSchema
>

export const ListUserProcessesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token for the next page of results. If empty, there are no more pages remaining.',
    }),
  ),
  processes: Schema.optionalKey(
    Schema.Array(GoogleAppsScriptTypeProcessSchema).annotate({
      description: 'List of processes matching request parameters.',
    }),
  ),
}).annotate({ description: 'Response with the list of Process resources.' })

export type ListUserProcessesResponse = Schema.Schema.Type<typeof ListUserProcessesResponseSchema>

export const VersionSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the version was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description for this version.' }),
  ),
  scriptId: Schema.optionalKey(
    Schema.String.annotate({ description: "The script project's Drive ID." }),
  ),
  versionNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The incremental ID that is created by Apps Script when a version is created. This is system assigned number and is immutable once created.',
    }),
  ),
}).annotate({
  description:
    'A resource representing a script project version. A version is a "snapshot" of a script project and is similar to a read-only branched release. When creating deployments, the version to use must be specified.',
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const ListVersionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token use to fetch the next page of records. if not exist in the response, that means no more versions to list.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(VersionSchema).annotate({ description: 'The list of versions.' }),
  ),
}).annotate({
  description: 'Response with the list of the versions for the specified script project.',
})

export type ListVersionsResponse = Schema.Schema.Type<typeof ListVersionsResponseSchema>

export const MetricsValueSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required field indicating the end time of the interval.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required field indicating the start time of the interval.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates the number of executions counted.' }),
  ),
}).annotate({ description: 'Metrics value that holds number of executions counted.' })

export type MetricsValue = Schema.Schema.Type<typeof MetricsValueSchema>

export const MetricsSchema = Schema.Struct({
  activeUsers: Schema.optionalKey(
    Schema.Array(MetricsValueSchema).annotate({ description: 'Number of active users.' }),
  ),
  failedExecutions: Schema.optionalKey(
    Schema.Array(MetricsValueSchema).annotate({ description: 'Number of failed executions.' }),
  ),
  totalExecutions: Schema.optionalKey(
    Schema.Array(MetricsValueSchema).annotate({ description: 'Number of total executions.' }),
  ),
}).annotate({
  description:
    'Resource containing usage stats for a given script, based on the supplied filter and mask present in the request.',
})

export type Metrics = Schema.Schema.Type<typeof MetricsSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The status code. For this API, this value either: - 10, indicating a `SCRIPT_TIMEOUT` error, - 3, indicating an `INVALID_ARGUMENT` error, or - 1, indicating a `CANCELLED` execution. ',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'An array that contains a single ExecutionError object that provides information about the nature of the error.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which is in English. Any user-facing error message is localized and sent in the details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    "If a `run` call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains this `Status` object.",
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This field indicates whether the script execution has completed. A completed execution has a populated `response` field containing the ExecutionResponse from function that was executed.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        "If a `run` call succeeds but the script function (or Apps Script itself) throws an exception, this field contains a Status object. The `Status` object's `details` field contains an array with a single ExecutionError object that provides information about the nature of the error.",
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        "If the script function returns successfully, this field contains an ExecutionResponse object with the function's return value.",
    }),
  ),
}).annotate({
  description:
    "A representation of an execution of an Apps Script function started with run. The execution response does not arrive until the function finishes executing. The maximum execution runtime is listed in the [Apps Script quotas guide](/apps-script/guides/services/quotas#current_limitations). After execution has started, it can have one of four outcomes: - If the script function returns successfully, the response field contains an ExecutionResponse object with the function's return value in the object's `result` field. - If the script function (or Apps Script itself) throws an exception, the error field contains a Status object. The `Status` object's `details` field contains an array with a single ExecutionError object that provides information about the nature of the error. - If the execution has not yet completed, the done field is `false` and the neither the `response` nor `error` fields are present. - If the `run` call itself fails (for example, because of a malformed request or an authorization error), the method returns an HTTP response code in the 4XX range with a different format for the response body. Client libraries automatically convert a 4XX response into an exception class. ",
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ProjectSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the script was created.' }),
  ),
  creator: Schema.optionalKey(
    GoogleAppsScriptTypeUserSchema.annotate({
      description: 'User who originally created the script.',
    }),
  ),
  lastModifyUser: Schema.optionalKey(
    GoogleAppsScriptTypeUserSchema.annotate({ description: 'User who last modified the script.' }),
  ),
  parentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The parent's Drive ID that the script will be attached to. This is usually the ID of a Google Document or Google Sheet. This filed is optional, and if not set, a stand-alone script will be created.",
    }),
  ),
  scriptId: Schema.optionalKey(
    Schema.String.annotate({ description: "The script project's Drive ID." }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title for the project.' })),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the script was last updated.' }),
  ),
}).annotate({ description: 'The script project resource.' })

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const UpdateDeploymentRequestSchema = Schema.Struct({
  deploymentConfig: Schema.optionalKey(
    DeploymentConfigSchema.annotate({ description: 'The deployment configuration.' }),
  ),
}).annotate({
  description: 'Request with deployment information to update an existing deployment.',
})

export type UpdateDeploymentRequest = Schema.Schema.Type<typeof UpdateDeploymentRequestSchema>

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
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      'userProcessFilter.deploymentId': Schema.optionalKey(Schema.String),
      'userProcessFilter.endTime': Schema.optionalKey(Schema.String),
      'userProcessFilter.functionName': Schema.optionalKey(Schema.String),
      'userProcessFilter.projectName': Schema.optionalKey(Schema.String),
      'userProcessFilter.scriptId': Schema.optionalKey(Schema.String),
      'userProcessFilter.startTime': Schema.optionalKey(Schema.String),
      'userProcessFilter.statuses': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'userProcessFilter.types': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'userProcessFilter.userAccessLevels': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER']),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListUserProcessesResponseSchema),
})

export const getV1ProcessesListScriptProcessesHandler = defineHandler({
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
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      scriptId: Schema.optionalKey(Schema.String),
      'scriptProcessFilter.deploymentId': Schema.optionalKey(Schema.String),
      'scriptProcessFilter.endTime': Schema.optionalKey(Schema.String),
      'scriptProcessFilter.functionName': Schema.optionalKey(Schema.String),
      'scriptProcessFilter.startTime': Schema.optionalKey(Schema.String),
      'scriptProcessFilter.statuses': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'scriptProcessFilter.types': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'scriptProcessFilter.userAccessLevels': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER']),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListScriptProcessesResponseSchema),
})

export const postV1ProjectsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CreateProjectRequestSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getV1ProjectsScriptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getV1ProjectsScriptIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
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
      versionNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentSchema),
})

export const putV1ProjectsScriptIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ContentSchema),
  response: Schema.toStandardSchemaV1(ContentSchema),
})

export const getV1ProjectsScriptIdDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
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
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDeploymentsResponseSchema),
})

export const postV1ProjectsScriptIdDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(DeploymentConfigSchema),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const getV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ scriptId: Schema.String, deploymentId: Schema.String }),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const putV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ scriptId: Schema.String, deploymentId: Schema.String }),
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
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const deleteV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ scriptId: Schema.String, deploymentId: Schema.String }),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1ProjectsScriptIdMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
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
      'metricsFilter.deploymentId': Schema.optionalKey(Schema.String),
      metricsGranularity: Schema.optionalKey(
        Schema.Literals(['UNSPECIFIED_GRANULARITY', 'WEEKLY', 'DAILY']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MetricsSchema),
})

export const getV1ProjectsScriptIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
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
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListVersionsResponseSchema),
})

export const postV1ProjectsScriptIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(VersionSchema),
  response: Schema.toStandardSchemaV1(VersionSchema),
})

export const getV1ProjectsScriptIdVersionsVersionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      scriptId: Schema.String,
      versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(VersionSchema),
})

export const postV1ScriptsScriptIdRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})
