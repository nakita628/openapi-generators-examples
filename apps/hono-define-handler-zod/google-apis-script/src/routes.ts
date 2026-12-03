import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleAppsScriptTypeFunctionSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The function name in the script project.' })
      .exactOptional(),
    parameters: z
      .array(z.string())
      .meta({
        description: 'The ordered list of parameter names of the function in the script project.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a function in a script project.' })

export type GoogleAppsScriptTypeFunction = z.infer<typeof GoogleAppsScriptTypeFunctionSchema>

export const GoogleAppsScriptTypeFunctionSetSchema = z
  .object({
    values: z
      .array(GoogleAppsScriptTypeFunctionSchema)
      .meta({ description: 'A list of functions composing the set.' })
      .exactOptional(),
  })
  .meta({ description: 'A set of functions. No duplicates are permitted.' })

export type GoogleAppsScriptTypeFunctionSet = z.infer<typeof GoogleAppsScriptTypeFunctionSetSchema>

export const GoogleAppsScriptTypeUserSchema = z
  .object({
    domain: z.string().meta({ description: "The user's domain." }).exactOptional(),
    email: z
      .string()
      .meta({ description: "The user's identifying email address." })
      .exactOptional(),
    name: z.string().meta({ description: "The user's display name." }).exactOptional(),
    photoUrl: z.string().meta({ description: "The user's photo." }).exactOptional(),
  })
  .meta({ description: 'A simple user profile resource.' })

export type GoogleAppsScriptTypeUser = z.infer<typeof GoogleAppsScriptTypeUserSchema>

export const FileSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Creation date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
      })
      .exactOptional(),
    functionSet: GoogleAppsScriptTypeFunctionSetSchema.meta({
      description: 'The defined set of functions in the script file, if any.',
    }).exactOptional(),
    lastModifyUser: GoogleAppsScriptTypeUserSchema.meta({
      description:
        'The user who modified the file most recently. This read-only field is only visible to users who have WRITER permission for the script project.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the file. The file extension is not part of the file name, which can be identified from the type field.',
      })
      .exactOptional(),
    source: z.string().meta({ description: 'The file content.' }).exactOptional(),
    type: z
      .enum(['ENUM_TYPE_UNSPECIFIED', 'SERVER_JS', 'HTML', 'JSON'])
      .meta({ description: 'The type of the file.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Last modified date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An individual file within a script project. A file is a third-party source code created by one or more developers. It can be a server-side JS code, HTML, or a configuration file. Each script project can contain multiple files.',
  })

export type File = z.infer<typeof FileSchema>

export const ContentSchema = z
  .object({
    files: z
      .array(FileSchema)
      .meta({
        description:
          'The list of script project files. One of the files is a script manifest; it must be named "appsscript", must have type of JSON, and include the manifest configurations for the project.',
      })
      .exactOptional(),
    scriptId: z.string().meta({ description: "The script project's Drive ID." }).exactOptional(),
  })
  .meta({ description: 'The Content resource.' })

export type Content = z.infer<typeof ContentSchema>

export const CreateProjectRequestSchema = z
  .object({
    parentId: z
      .string()
      .meta({
        description:
          'The Drive ID of a parent file that the created script project is bound to. This is usually the ID of a Google Doc, Google Sheet, Google Form, or Google Slides file. If not set, a standalone script project is created.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title for the project.' }).exactOptional(),
  })
  .meta({ description: 'Request to create a script project. Request to create a script project.' })

export type CreateProjectRequest = z.infer<typeof CreateProjectRequestSchema>

export const DeploymentConfigSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description for this deployment.' })
      .exactOptional(),
    manifestFileName: z
      .string()
      .meta({ description: 'The manifest file name for this deployment.' })
      .exactOptional(),
    scriptId: z.string().meta({ description: "The script project's Drive ID." }).exactOptional(),
    versionNumber: z
      .int32()
      .meta({ description: 'The version number on which this deployment is based.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata the defines how a deployment is configured.' })

export type DeploymentConfig = z.infer<typeof DeploymentConfigSchema>

export const GoogleAppsScriptTypeAddOnEntryPointSchema = z
  .object({
    addOnType: z
      .enum(['UNKNOWN_ADDON_TYPE', 'GMAIL', 'DATA_STUDIO'])
      .meta({ description: "The add-on's required list of supported container types." })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The add-on's optional description." })
      .exactOptional(),
    helpUrl: z.string().meta({ description: "The add-on's optional help URL." }).exactOptional(),
    postInstallTipUrl: z
      .string()
      .meta({ description: "The add-on's required post install tip URL." })
      .exactOptional(),
    reportIssueUrl: z
      .string()
      .meta({ description: "The add-on's optional report issue URL." })
      .exactOptional(),
    title: z.string().meta({ description: "The add-on's required title." }).exactOptional(),
  })
  .meta({ description: 'An add-on entry point.' })

export type GoogleAppsScriptTypeAddOnEntryPoint = z.infer<
  typeof GoogleAppsScriptTypeAddOnEntryPointSchema
>

export const GoogleAppsScriptTypeExecutionApiConfigSchema = z
  .object({
    access: z
      .enum(['UNKNOWN_ACCESS', 'MYSELF', 'DOMAIN', 'ANYONE', 'ANYONE_ANONYMOUS'])
      .meta({ description: 'Who has permission to run the API executable.' })
      .exactOptional(),
  })
  .meta({ description: 'API executable entry point configuration.' })

export type GoogleAppsScriptTypeExecutionApiConfig = z.infer<
  typeof GoogleAppsScriptTypeExecutionApiConfigSchema
>

export const GoogleAppsScriptTypeExecutionApiEntryPointSchema = z
  .object({
    entryPointConfig: GoogleAppsScriptTypeExecutionApiConfigSchema.meta({
      description: "The entry point's configuration.",
    }).exactOptional(),
  })
  .meta({ description: 'An API executable entry point.' })

export type GoogleAppsScriptTypeExecutionApiEntryPoint = z.infer<
  typeof GoogleAppsScriptTypeExecutionApiEntryPointSchema
>

export const GoogleAppsScriptTypeWebAppConfigSchema = z
  .object({
    access: z
      .enum(['UNKNOWN_ACCESS', 'MYSELF', 'DOMAIN', 'ANYONE', 'ANYONE_ANONYMOUS'])
      .meta({ description: 'Who has permission to run the web app.' })
      .exactOptional(),
    executeAs: z
      .enum(['UNKNOWN_EXECUTE_AS', 'USER_ACCESSING', 'USER_DEPLOYING'])
      .meta({ description: 'Who to execute the web app as.' })
      .exactOptional(),
  })
  .meta({ description: 'Web app entry point configuration.' })

export type GoogleAppsScriptTypeWebAppConfig = z.infer<
  typeof GoogleAppsScriptTypeWebAppConfigSchema
>

export const GoogleAppsScriptTypeWebAppEntryPointSchema = z
  .object({
    entryPointConfig: GoogleAppsScriptTypeWebAppConfigSchema.meta({
      description: "The entry point's configuration.",
    }).exactOptional(),
    url: z.string().meta({ description: 'The URL for the web application.' }).exactOptional(),
  })
  .meta({ description: 'A web application entry point.' })

export type GoogleAppsScriptTypeWebAppEntryPoint = z.infer<
  typeof GoogleAppsScriptTypeWebAppEntryPointSchema
>

export const EntryPointSchema = z
  .object({
    addOn: GoogleAppsScriptTypeAddOnEntryPointSchema.meta({
      description: 'Add-on properties.',
    }).exactOptional(),
    entryPointType: z
      .enum(['ENTRY_POINT_TYPE_UNSPECIFIED', 'WEB_APP', 'EXECUTION_API', 'ADD_ON'])
      .meta({ description: 'The type of the entry point.' })
      .exactOptional(),
    executionApi: GoogleAppsScriptTypeExecutionApiEntryPointSchema.meta({
      description: 'An entry point specification for Apps Script API execution calls.',
    }).exactOptional(),
    webApp: GoogleAppsScriptTypeWebAppEntryPointSchema.meta({
      description: 'An entry point specification for web apps.',
    }).exactOptional(),
  })
  .meta({ description: 'A configuration that defines how a deployment is accessed externally.' })

export type EntryPoint = z.infer<typeof EntryPointSchema>

export const DeploymentSchema = z
  .object({
    deploymentConfig: DeploymentConfigSchema.meta({
      description: 'The deployment configuration.',
    }).exactOptional(),
    deploymentId: z
      .string()
      .meta({ description: 'The deployment ID for this deployment.' })
      .exactOptional(),
    entryPoints: z
      .array(EntryPointSchema)
      .meta({ description: "The deployment's entry points." })
      .exactOptional(),
    updateTime: z.string().meta({ description: 'Last modified date time stamp.' }).exactOptional(),
  })
  .meta({ description: 'Representation of a single script deployment.' })

export type Deployment = z.infer<typeof DeploymentSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

type ValueType = {
  boolValue?: boolean
  bytesValue?: string
  dateValue?: string
  listValue?: z.infer<typeof ListValueSchema>
  nullValue?: 'NULL_VALUE'
  numberValue?: number
  protoValue?: { [key: string]: { [key: string]: unknown } }
  stringValue?: string
  structValue?: z.infer<typeof StructSchema>
}

export const ValueSchema: z.ZodType<ValueType> = z
  .object({
    boolValue: z.boolean().meta({ description: 'Represents a boolean value.' }).exactOptional(),
    bytesValue: z.string().meta({ description: 'Represents raw byte values.' }).exactOptional(),
    dateValue: z
      .string()
      .meta({ description: 'Represents a date in ms since the epoch.' })
      .exactOptional(),
    listValue: z
      .lazy(() => ListValueSchema)
      .meta({ description: 'Represents a repeated `Value`.' })
      .exactOptional(),
    nullValue: z
      .literal('NULL_VALUE')
      .meta({ description: 'Represents a null value.' })
      .exactOptional(),
    numberValue: z.number().meta({ description: 'Represents a double value.' }).exactOptional(),
    protoValue: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'Represents a structured proto value.' })
      .exactOptional(),
    stringValue: z.string().meta({ description: 'Represents a string value.' }).exactOptional(),
    structValue: z
      .lazy(() => StructSchema)
      .meta({ description: 'Represents a structured value.' })
      .exactOptional(),
  })
  .meta({
    description:
      '`Value` represents a dynamically typed value which is the outcome of an executed script.',
  })

export type Value = z.infer<typeof ValueSchema>

type ListValueType = { values?: z.infer<typeof ValueSchema>[] }

export const ListValueSchema: z.ZodType<ListValueType> = z
  .object({
    values: z
      .array(z.lazy(() => ValueSchema))
      .meta({ description: 'Repeated field of dynamically typed values.' })
      .exactOptional(),
  })
  .meta({ description: '`ListValue` is a wrapper around a repeated field of values.' })

export type ListValue = z.infer<typeof ListValueSchema>

type StructType = { fields?: { [key: string]: z.infer<typeof ValueSchema> } }

export const StructSchema: z.ZodType<StructType> = z
  .object({
    fields: z
      .record(
        z.string(),
        z.lazy(() => ValueSchema),
      )
      .meta({ description: 'Unordered map of dynamically typed values.' })
      .exactOptional(),
  })
  .meta({
    description:
      '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
  })

export type Struct = z.infer<typeof StructSchema>

export const ScriptExecutionResultSchema = z
  .object({
    returnValue: ValueSchema.meta({
      description: 'The returned value of the execution.',
    }).exactOptional(),
  })
  .meta({ description: 'The result of an execution.' })

export type ScriptExecutionResult = z.infer<typeof ScriptExecutionResultSchema>

export const ExecuteStreamResponseSchema = z
  .object({
    result: ScriptExecutionResultSchema.meta({
      description: 'The result of the execution.',
    }).exactOptional(),
  })
  .meta({
    description: 'The response for executing or debugging a function in an Apps Script project.',
  })

export type ExecuteStreamResponse = z.infer<typeof ExecuteStreamResponseSchema>

export const ScriptStackTraceElementSchema = z
  .object({
    function: z
      .string()
      .meta({ description: 'The name of the function that failed.' })
      .exactOptional(),
    lineNumber: z
      .int32()
      .meta({ description: 'The line number where the script failed.' })
      .exactOptional(),
  })
  .meta({ description: 'A stack trace through the script that shows where the execution failed.' })

export type ScriptStackTraceElement = z.infer<typeof ScriptStackTraceElementSchema>

export const ExecutionErrorSchema = z
  .object({
    errorMessage: z
      .string()
      .meta({
        description:
          "The error message thrown by Apps Script, usually localized into the user's language.",
      })
      .exactOptional(),
    errorType: z
      .string()
      .meta({
        description:
          'The error type, for example `TypeError` or `ReferenceError`. If the error type is unavailable, this field is not included.',
      })
      .exactOptional(),
    scriptStackTraceElements: z
      .array(ScriptStackTraceElementSchema)
      .meta({
        description:
          'An array of objects that provide a stack trace through the script to show where the execution failed, with the deepest call first.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An object that provides information about the nature of an error resulting from an attempted execution of a script function using the Apps Script API. If a run call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains a Status object. The `Status` object's `details` field contains an array with a single one of these `ExecutionError` objects.",
  })

export type ExecutionError = z.infer<typeof ExecutionErrorSchema>

export const ExecutionRequestSchema = z
  .object({
    devMode: z
      .boolean()
      .meta({
        description:
          'If `true` and the user is an owner of the script, the script runs at the most recently saved version rather than the version deployed for use with the Apps Script API. Optional; default is `false`.',
      })
      .exactOptional(),
    function: z
      .string()
      .meta({
        description:
          'The name of the function to execute in the given script. The name does not include parentheses or parameters. It can reference a function in an included library such as `Library.libFunction1`.',
      })
      .exactOptional(),
    parameters: z
      .array(z.any())
      .meta({
        description:
          'The parameters to be passed to the function being executed. The object type for each parameter should match the expected type in Apps Script. Parameters cannot be Apps Script-specific object types (such as a `Document` or a `Calendar`); they can only be primitive types such as `string`, `number`, `array`, `object`, or `boolean`. Optional.',
      })
      .exactOptional(),
    sessionState: z
      .string()
      .meta({
        description:
          '*Deprecated*. For use with Android add-ons only. An ID that represents the user\'s current session in the Android app for Google Docs or Sheets, included as extra data in the [Intent](https://developer.android.com/guide/components/intents-filters.html) that launches the add-on. When an Android add-on is run with a session state, it gains the privileges of a [bound](https://developers.google.com/apps-script/guides/bound) script—that is, it can access information like the user\'s current cursor position (in Docs) or selected cell (in Sheets). To retrieve the state, call `Intent.getStringExtra("com.google.android.apps.docs.addons.SessionState")`. Optional.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A request to run the function in a script. The script is identified by the specified `script_id`. Executing a function on a script returns results based on the implementation of the script.',
  })

export type ExecutionRequest = z.infer<typeof ExecutionRequestSchema>

export const ExecutionResponseSchema = z
  .object({
    result: z
      .any()
      .meta({
        description:
          'The return value of the script function. The type matches the object type returned in Apps Script. Functions called using the Apps Script API cannot return Apps Script-specific objects (such as a `Document` or a `Calendar`); they can only return primitive types such as a `string`, `number`, `array`, `object`, or `boolean`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An object that provides the return value of a function executed using the Apps Script API. If the script function returns successfully, the response body's response field contains this `ExecutionResponse` object.",
  })

export type ExecutionResponse = z.infer<typeof ExecutionResponseSchema>

export const GoogleAppsScriptTypeProcessSchema = z
  .object({
    duration: z
      .string()
      .meta({ description: 'Duration the execution spent executing.' })
      .exactOptional(),
    functionName: z
      .string()
      .meta({ description: 'Name of the function the started the execution.' })
      .exactOptional(),
    processStatus: z
      .enum([
        'PROCESS_STATUS_UNSPECIFIED',
        'RUNNING',
        'PAUSED',
        'COMPLETED',
        'CANCELED',
        'FAILED',
        'TIMED_OUT',
        'UNKNOWN',
        'DELAYED',
      ])
      .meta({ description: 'The executions status.' })
      .exactOptional(),
    processType: z
      .enum([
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
      ])
      .meta({ description: 'The executions type.' })
      .exactOptional(),
    projectName: z
      .string()
      .meta({ description: 'Name of the script being executed.' })
      .exactOptional(),
    startTime: z.string().meta({ description: 'Time the execution started.' }).exactOptional(),
    userAccessLevel: z
      .enum(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER'])
      .meta({ description: 'The executing users access level to the script.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Representation of a single script process execution that was started from the script editor, a trigger, an application, or using the Apps Script API. This is distinct from the `Operation` resource, which only represents executions started via the Apps Script API.',
  })

export type GoogleAppsScriptTypeProcess = z.infer<typeof GoogleAppsScriptTypeProcessSchema>

export const ListDeploymentsResponseSchema = z
  .object({
    deployments: z
      .array(DeploymentSchema)
      .meta({ description: 'The list of deployments.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'The token that can be used in the next call to get the next page of results.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response with the list of deployments for the specified Apps Script project.',
  })

export type ListDeploymentsResponse = z.infer<typeof ListDeploymentsResponseSchema>

export const ListScriptProcessesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token for the next page of results. If empty, there are no more pages remaining.',
      })
      .exactOptional(),
    processes: z
      .array(GoogleAppsScriptTypeProcessSchema)
      .meta({ description: 'List of processes matching request parameters.' })
      .exactOptional(),
  })
  .meta({ description: 'Response with the list of Process resources.' })

export type ListScriptProcessesResponse = z.infer<typeof ListScriptProcessesResponseSchema>

export const ListUserProcessesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token for the next page of results. If empty, there are no more pages remaining.',
      })
      .exactOptional(),
    processes: z
      .array(GoogleAppsScriptTypeProcessSchema)
      .meta({ description: 'List of processes matching request parameters.' })
      .exactOptional(),
  })
  .meta({ description: 'Response with the list of Process resources.' })

export type ListUserProcessesResponse = z.infer<typeof ListUserProcessesResponseSchema>

export const VersionSchema = z
  .object({
    createTime: z.string().meta({ description: 'When the version was created.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description for this version.' })
      .exactOptional(),
    scriptId: z.string().meta({ description: "The script project's Drive ID." }).exactOptional(),
    versionNumber: z
      .int32()
      .meta({
        description:
          'The incremental ID that is created by Apps Script when a version is created. This is system assigned number and is immutable once created.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A resource representing a script project version. A version is a "snapshot" of a script project and is similar to a read-only branched release. When creating deployments, the version to use must be specified.',
  })

export type Version = z.infer<typeof VersionSchema>

export const ListVersionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The token use to fetch the next page of records. if not exist in the response, that means no more versions to list.',
      })
      .exactOptional(),
    versions: z.array(VersionSchema).meta({ description: 'The list of versions.' }).exactOptional(),
  })
  .meta({ description: 'Response with the list of the versions for the specified script project.' })

export type ListVersionsResponse = z.infer<typeof ListVersionsResponseSchema>

export const MetricsValueSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'Required field indicating the end time of the interval.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Required field indicating the start time of the interval.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Indicates the number of executions counted.' })
      .exactOptional(),
  })
  .meta({ description: 'Metrics value that holds number of executions counted.' })

export type MetricsValue = z.infer<typeof MetricsValueSchema>

export const MetricsSchema = z
  .object({
    activeUsers: z
      .array(MetricsValueSchema)
      .meta({ description: 'Number of active users.' })
      .exactOptional(),
    failedExecutions: z
      .array(MetricsValueSchema)
      .meta({ description: 'Number of failed executions.' })
      .exactOptional(),
    totalExecutions: z
      .array(MetricsValueSchema)
      .meta({ description: 'Number of total executions.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Resource containing usage stats for a given script, based on the supplied filter and mask present in the request.',
  })

export type Metrics = z.infer<typeof MetricsSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({
        description:
          'The status code. For this API, this value either: - 10, indicating a `SCRIPT_TIMEOUT` error, - 3, indicating an `INVALID_ARGUMENT` error, or - 1, indicating a `CANCELLED` execution. ',
      })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'An array that contains a single ExecutionError object that provides information about the nature of the error.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which is in English. Any user-facing error message is localized and sent in the details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "If a `run` call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains this `Status` object.",
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'This field indicates whether the script execution has completed. A completed execution has a populated `response` field containing the ExecutionResponse from function that was executed.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description:
        "If a `run` call succeeds but the script function (or Apps Script itself) throws an exception, this field contains a Status object. The `Status` object's `details` field contains an array with a single ExecutionError object that provides information about the nature of the error.",
    }).exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          "If the script function returns successfully, this field contains an ExecutionResponse object with the function's return value.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A representation of an execution of an Apps Script function started with run. The execution response does not arrive until the function finishes executing. The maximum execution runtime is listed in the [Apps Script quotas guide](/apps-script/guides/services/quotas#current_limitations). After execution has started, it can have one of four outcomes: - If the script function returns successfully, the response field contains an ExecutionResponse object with the function's return value in the object's `result` field. - If the script function (or Apps Script itself) throws an exception, the error field contains a Status object. The `Status` object's `details` field contains an array with a single ExecutionError object that provides information about the nature of the error. - If the execution has not yet completed, the done field is `false` and the neither the `response` nor `error` fields are present. - If the `run` call itself fails (for example, because of a malformed request or an authorization error), the method returns an HTTP response code in the 4XX range with a different format for the response body. Client libraries automatically convert a 4XX response into an exception class. ",
  })

export type Operation = z.infer<typeof OperationSchema>

export const ProjectSchema = z
  .object({
    createTime: z.string().meta({ description: 'When the script was created.' }).exactOptional(),
    creator: GoogleAppsScriptTypeUserSchema.meta({
      description: 'User who originally created the script.',
    }).exactOptional(),
    lastModifyUser: GoogleAppsScriptTypeUserSchema.meta({
      description: 'User who last modified the script.',
    }).exactOptional(),
    parentId: z
      .string()
      .meta({
        description:
          "The parent's Drive ID that the script will be attached to. This is usually the ID of a Google Document or Google Sheet. This filed is optional, and if not set, a stand-alone script will be created.",
      })
      .exactOptional(),
    scriptId: z.string().meta({ description: "The script project's Drive ID." }).exactOptional(),
    title: z.string().meta({ description: 'The title for the project.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'When the script was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'The script project resource.' })

export type Project = z.infer<typeof ProjectSchema>

export const UpdateDeploymentRequestSchema = z
  .object({
    deploymentConfig: DeploymentConfigSchema.meta({
      description: 'The deployment configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'Request with deployment information to update an existing deployment.' })

export type UpdateDeploymentRequest = z.infer<typeof UpdateDeploymentRequestSchema>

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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    'userProcessFilter.deploymentId': z.string().exactOptional(),
    'userProcessFilter.endTime': z.string().exactOptional(),
    'userProcessFilter.functionName': z.string().exactOptional(),
    'userProcessFilter.projectName': z.string().exactOptional(),
    'userProcessFilter.scriptId': z.string().exactOptional(),
    'userProcessFilter.startTime': z.string().exactOptional(),
    'userProcessFilter.statuses': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'userProcessFilter.types': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'userProcessFilter.userAccessLevels': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER'])),
      )
      .exactOptional(),
  }),
  response: ListUserProcessesResponseSchema,
})

export const getV1ProcessesListScriptProcessesHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    scriptId: z.string().exactOptional(),
    'scriptProcessFilter.deploymentId': z.string().exactOptional(),
    'scriptProcessFilter.endTime': z.string().exactOptional(),
    'scriptProcessFilter.functionName': z.string().exactOptional(),
    'scriptProcessFilter.startTime': z.string().exactOptional(),
    'scriptProcessFilter.statuses': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'scriptProcessFilter.types': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'scriptProcessFilter.userAccessLevels': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['USER_ACCESS_LEVEL_UNSPECIFIED', 'NONE', 'READ', 'WRITE', 'OWNER'])),
      )
      .exactOptional(),
  }),
  response: ListScriptProcessesResponseSchema,
})

export const postV1ProjectsHandler = defineHandler({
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
  json: CreateProjectRequestSchema,
  response: ProjectSchema,
})

export const getV1ProjectsScriptIdHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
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
  response: ProjectSchema,
})

export const getV1ProjectsScriptIdContentHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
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
    versionNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ContentSchema,
})

export const putV1ProjectsScriptIdContentHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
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
  json: ContentSchema,
  response: ContentSchema,
})

export const getV1ProjectsScriptIdDeploymentsHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDeploymentsResponseSchema,
})

export const postV1ProjectsScriptIdDeploymentsHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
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
  json: DeploymentConfigSchema,
  response: DeploymentSchema,
})

export const getV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ scriptId: z.string(), deploymentId: z.string() }),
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
  response: DeploymentSchema,
})

export const putV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ scriptId: z.string(), deploymentId: z.string() }),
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
  json: UpdateDeploymentRequestSchema,
  response: DeploymentSchema,
})

export const deleteV1ProjectsScriptIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ scriptId: z.string(), deploymentId: z.string() }),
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
  response: EmptySchema,
})

export const getV1ProjectsScriptIdMetricsHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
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
    'metricsFilter.deploymentId': z.string().exactOptional(),
    metricsGranularity: z.enum(['UNSPECIFIED_GRANULARITY', 'WEEKLY', 'DAILY']).exactOptional(),
  }),
  response: MetricsSchema,
})

export const getV1ProjectsScriptIdVersionsHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListVersionsResponseSchema,
})

export const postV1ProjectsScriptIdVersionsHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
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
  json: VersionSchema,
  response: VersionSchema,
})

export const getV1ProjectsScriptIdVersionsVersionNumberHandler = defineHandler({
  param: z.object({
    scriptId: z.string(),
    versionNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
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
  response: VersionSchema,
})

export const postV1ScriptsScriptIdRunHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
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
  json: ExecutionRequestSchema,
  response: OperationSchema,
})
