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

export const GoogleAppsScriptTypeFunctionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The function name in the script project.' })),
    parameters: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The ordered list of parameter names of the function in the script project.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsScriptTypeFunction',
    description: 'Represents a function in a script project.',
  },
)

export type GoogleAppsScriptTypeFunction = Static<typeof GoogleAppsScriptTypeFunctionSchema>

export const GoogleAppsScriptTypeFunctionSetSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(GoogleAppsScriptTypeFunctionSchema, {
        description: 'A list of functions composing the set.',
      }),
    ),
  },
  {
    ref: 'GoogleAppsScriptTypeFunctionSet',
    description: 'A set of functions. No duplicates are permitted.',
  },
)

export type GoogleAppsScriptTypeFunctionSet = Static<typeof GoogleAppsScriptTypeFunctionSetSchema>

export const GoogleAppsScriptTypeUserSchema = Type.Object(
  {
    domain: Type.Optional(Type.String({ description: "The user's domain." })),
    email: Type.Optional(Type.String({ description: "The user's identifying email address." })),
    name: Type.Optional(Type.String({ description: "The user's display name." })),
    photoUrl: Type.Optional(Type.String({ description: "The user's photo." })),
  },
  { ref: 'GoogleAppsScriptTypeUser', description: 'A simple user profile resource.' },
)

export type GoogleAppsScriptTypeUser = Static<typeof GoogleAppsScriptTypeUserSchema>

export const FileSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Creation date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
      }),
    ),
    functionSet: Type.Optional(GoogleAppsScriptTypeFunctionSetSchema),
    lastModifyUser: Type.Optional(GoogleAppsScriptTypeUserSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the file. The file extension is not part of the file name, which can be identified from the type field.',
      }),
    ),
    source: Type.Optional(Type.String({ description: 'The file content.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENUM_TYPE_UNSPECIFIED'),
          Type.Literal('SERVER_JS'),
          Type.Literal('HTML'),
          Type.Literal('JSON'),
        ],
        { description: 'The type of the file.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Last modified date timestamp. This read-only field is only visible to users who have WRITER permission for the script project.',
      }),
    ),
  },
  {
    ref: 'File',
    description:
      'An individual file within a script project. A file is a third-party source code created by one or more developers. It can be a server-side JS code, HTML, or a configuration file. Each script project can contain multiple files.',
  },
)

export type File = Static<typeof FileSchema>

export const ContentSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(FileSchema, {
        description:
          'The list of script project files. One of the files is a script manifest; it must be named "appsscript", must have type of JSON, and include the manifest configurations for the project.',
      }),
    ),
    scriptId: Type.Optional(Type.String({ description: "The script project's Drive ID." })),
  },
  { ref: 'Content', description: 'The Content resource.' },
)

export type Content = Static<typeof ContentSchema>

export const CreateProjectRequestSchema = Type.Object(
  {
    parentId: Type.Optional(
      Type.String({
        description:
          'The Drive ID of a parent file that the created script project is bound to. This is usually the ID of a Google Doc, Google Sheet, Google Form, or Google Slides file. If not set, a standalone script project is created.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title for the project.' })),
  },
  {
    ref: 'CreateProjectRequest',
    description: 'Request to create a script project. Request to create a script project.',
  },
)

export type CreateProjectRequest = Static<typeof CreateProjectRequestSchema>

export const DeploymentConfigSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description for this deployment.' }),
    ),
    manifestFileName: Type.Optional(
      Type.String({ description: 'The manifest file name for this deployment.' }),
    ),
    scriptId: Type.Optional(Type.String({ description: "The script project's Drive ID." })),
    versionNumber: Type.Optional(
      Type.Integer({ description: 'The version number on which this deployment is based.' }),
    ),
  },
  { ref: 'DeploymentConfig', description: 'Metadata the defines how a deployment is configured.' },
)

export type DeploymentConfig = Static<typeof DeploymentConfigSchema>

export const GoogleAppsScriptTypeAddOnEntryPointSchema = Type.Object(
  {
    addOnType: Type.Optional(
      Type.Union(
        [Type.Literal('UNKNOWN_ADDON_TYPE'), Type.Literal('GMAIL'), Type.Literal('DATA_STUDIO')],
        { description: "The add-on's required list of supported container types." },
      ),
    ),
    description: Type.Optional(Type.String({ description: "The add-on's optional description." })),
    helpUrl: Type.Optional(Type.String({ description: "The add-on's optional help URL." })),
    postInstallTipUrl: Type.Optional(
      Type.String({ description: "The add-on's required post install tip URL." }),
    ),
    reportIssueUrl: Type.Optional(
      Type.String({ description: "The add-on's optional report issue URL." }),
    ),
    title: Type.Optional(Type.String({ description: "The add-on's required title." })),
  },
  { ref: 'GoogleAppsScriptTypeAddOnEntryPoint', description: 'An add-on entry point.' },
)

export type GoogleAppsScriptTypeAddOnEntryPoint = Static<
  typeof GoogleAppsScriptTypeAddOnEntryPointSchema
>

export const GoogleAppsScriptTypeExecutionApiConfigSchema = Type.Object(
  {
    access: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_ACCESS'),
          Type.Literal('MYSELF'),
          Type.Literal('DOMAIN'),
          Type.Literal('ANYONE'),
          Type.Literal('ANYONE_ANONYMOUS'),
        ],
        { description: 'Who has permission to run the API executable.' },
      ),
    ),
  },
  {
    ref: 'GoogleAppsScriptTypeExecutionApiConfig',
    description: 'API executable entry point configuration.',
  },
)

export type GoogleAppsScriptTypeExecutionApiConfig = Static<
  typeof GoogleAppsScriptTypeExecutionApiConfigSchema
>

export const GoogleAppsScriptTypeExecutionApiEntryPointSchema = Type.Object(
  { entryPointConfig: Type.Optional(GoogleAppsScriptTypeExecutionApiConfigSchema) },
  {
    ref: 'GoogleAppsScriptTypeExecutionApiEntryPoint',
    description: 'An API executable entry point.',
  },
)

export type GoogleAppsScriptTypeExecutionApiEntryPoint = Static<
  typeof GoogleAppsScriptTypeExecutionApiEntryPointSchema
>

export const GoogleAppsScriptTypeWebAppConfigSchema = Type.Object(
  {
    access: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_ACCESS'),
          Type.Literal('MYSELF'),
          Type.Literal('DOMAIN'),
          Type.Literal('ANYONE'),
          Type.Literal('ANYONE_ANONYMOUS'),
        ],
        { description: 'Who has permission to run the web app.' },
      ),
    ),
    executeAs: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_EXECUTE_AS'),
          Type.Literal('USER_ACCESSING'),
          Type.Literal('USER_DEPLOYING'),
        ],
        { description: 'Who to execute the web app as.' },
      ),
    ),
  },
  { ref: 'GoogleAppsScriptTypeWebAppConfig', description: 'Web app entry point configuration.' },
)

export type GoogleAppsScriptTypeWebAppConfig = Static<typeof GoogleAppsScriptTypeWebAppConfigSchema>

export const GoogleAppsScriptTypeWebAppEntryPointSchema = Type.Object(
  {
    entryPointConfig: Type.Optional(GoogleAppsScriptTypeWebAppConfigSchema),
    url: Type.Optional(Type.String({ description: 'The URL for the web application.' })),
  },
  { ref: 'GoogleAppsScriptTypeWebAppEntryPoint', description: 'A web application entry point.' },
)

export type GoogleAppsScriptTypeWebAppEntryPoint = Static<
  typeof GoogleAppsScriptTypeWebAppEntryPointSchema
>

export const EntryPointSchema = Type.Object(
  {
    addOn: Type.Optional(GoogleAppsScriptTypeAddOnEntryPointSchema),
    entryPointType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTRY_POINT_TYPE_UNSPECIFIED'),
          Type.Literal('WEB_APP'),
          Type.Literal('EXECUTION_API'),
          Type.Literal('ADD_ON'),
        ],
        { description: 'The type of the entry point.' },
      ),
    ),
    executionApi: Type.Optional(GoogleAppsScriptTypeExecutionApiEntryPointSchema),
    webApp: Type.Optional(GoogleAppsScriptTypeWebAppEntryPointSchema),
  },
  {
    ref: 'EntryPoint',
    description: 'A configuration that defines how a deployment is accessed externally.',
  },
)

export type EntryPoint = Static<typeof EntryPointSchema>

export const DeploymentSchema = Type.Object(
  {
    deploymentConfig: Type.Optional(DeploymentConfigSchema),
    deploymentId: Type.Optional(
      Type.String({ description: 'The deployment ID for this deployment.' }),
    ),
    entryPoints: Type.Optional(
      Type.Array(EntryPointSchema, { description: "The deployment's entry points." }),
    ),
    updateTime: Type.Optional(Type.String({ description: 'Last modified date time stamp.' })),
  },
  { ref: 'Deployment', description: 'Representation of a single script deployment.' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ValueSchema = Type.Cyclic(
  {
    StructSchema: Type.Object(
      {
        fields: Type.Optional(
          Type.Record(Type.String(), Type.Ref('ValueSchema'), {
            description: 'Unordered map of dynamically typed values.',
          }),
        ),
      },
      {
        description:
          '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
      },
    ),
    ListValueSchema: Type.Object(
      {
        values: Type.Optional(
          Type.Array(Type.Ref('ValueSchema'), {
            description: 'Repeated field of dynamically typed values.',
          }),
        ),
      },
      { description: '`ListValue` is a wrapper around a repeated field of values.' },
    ),
    ValueSchema: Type.Object(
      {
        boolValue: Type.Optional(Type.Boolean({ description: 'Represents a boolean value.' })),
        bytesValue: Type.Optional(Type.String({ description: 'Represents raw byte values.' })),
        dateValue: Type.Optional(
          Type.String({ description: 'Represents a date in ms since the epoch.' }),
        ),
        listValue: Type.Optional(
          Type.Ref('ListValueSchema', { description: 'Represents a repeated `Value`.' }),
        ),
        nullValue: Type.Optional(
          Type.Literal('NULL_VALUE', { description: 'Represents a null value.' }),
        ),
        numberValue: Type.Optional(Type.Number({ description: 'Represents a double value.' })),
        protoValue: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Any({
              description: 'Properties of the object. Contains field @type with type URL.',
            }),
            { description: 'Represents a structured proto value.' },
          ),
        ),
        stringValue: Type.Optional(Type.String({ description: 'Represents a string value.' })),
        structValue: Type.Optional(
          Type.Ref('StructSchema', { description: 'Represents a structured value.' }),
        ),
      },
      {
        description:
          '`Value` represents a dynamically typed value which is the outcome of an executed script.',
      },
    ),
  },
  'ValueSchema',
  { ref: 'Value' },
)

export type Value = Static<typeof ValueSchema>

export const ListValueSchema = Type.Cyclic(
  {
    StructSchema: Type.Object(
      {
        fields: Type.Optional(
          Type.Record(Type.String(), Type.Ref('ValueSchema'), {
            description: 'Unordered map of dynamically typed values.',
          }),
        ),
      },
      {
        description:
          '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
      },
    ),
    ValueSchema: Type.Object(
      {
        boolValue: Type.Optional(Type.Boolean({ description: 'Represents a boolean value.' })),
        bytesValue: Type.Optional(Type.String({ description: 'Represents raw byte values.' })),
        dateValue: Type.Optional(
          Type.String({ description: 'Represents a date in ms since the epoch.' }),
        ),
        listValue: Type.Optional(
          Type.Ref('ListValueSchema', { description: 'Represents a repeated `Value`.' }),
        ),
        nullValue: Type.Optional(
          Type.Literal('NULL_VALUE', { description: 'Represents a null value.' }),
        ),
        numberValue: Type.Optional(Type.Number({ description: 'Represents a double value.' })),
        protoValue: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Any({
              description: 'Properties of the object. Contains field @type with type URL.',
            }),
            { description: 'Represents a structured proto value.' },
          ),
        ),
        stringValue: Type.Optional(Type.String({ description: 'Represents a string value.' })),
        structValue: Type.Optional(
          Type.Ref('StructSchema', { description: 'Represents a structured value.' }),
        ),
      },
      {
        description:
          '`Value` represents a dynamically typed value which is the outcome of an executed script.',
      },
    ),
    ListValueSchema: Type.Object(
      {
        values: Type.Optional(
          Type.Array(Type.Ref('ValueSchema'), {
            description: 'Repeated field of dynamically typed values.',
          }),
        ),
      },
      { description: '`ListValue` is a wrapper around a repeated field of values.' },
    ),
  },
  'ListValueSchema',
  { ref: 'ListValue' },
)

export type ListValue = Static<typeof ListValueSchema>

export const StructSchema = Type.Cyclic(
  {
    ValueSchema: Type.Object(
      {
        boolValue: Type.Optional(Type.Boolean({ description: 'Represents a boolean value.' })),
        bytesValue: Type.Optional(Type.String({ description: 'Represents raw byte values.' })),
        dateValue: Type.Optional(
          Type.String({ description: 'Represents a date in ms since the epoch.' }),
        ),
        listValue: Type.Optional(
          Type.Ref('ListValueSchema', { description: 'Represents a repeated `Value`.' }),
        ),
        nullValue: Type.Optional(
          Type.Literal('NULL_VALUE', { description: 'Represents a null value.' }),
        ),
        numberValue: Type.Optional(Type.Number({ description: 'Represents a double value.' })),
        protoValue: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Any({
              description: 'Properties of the object. Contains field @type with type URL.',
            }),
            { description: 'Represents a structured proto value.' },
          ),
        ),
        stringValue: Type.Optional(Type.String({ description: 'Represents a string value.' })),
        structValue: Type.Optional(
          Type.Ref('StructSchema', { description: 'Represents a structured value.' }),
        ),
      },
      {
        description:
          '`Value` represents a dynamically typed value which is the outcome of an executed script.',
      },
    ),
    ListValueSchema: Type.Object(
      {
        values: Type.Optional(
          Type.Array(Type.Ref('ValueSchema'), {
            description: 'Repeated field of dynamically typed values.',
          }),
        ),
      },
      { description: '`ListValue` is a wrapper around a repeated field of values.' },
    ),
    StructSchema: Type.Object(
      {
        fields: Type.Optional(
          Type.Record(Type.String(), Type.Ref('ValueSchema'), {
            description: 'Unordered map of dynamically typed values.',
          }),
        ),
      },
      {
        description:
          '`Struct` represents a structured data value, consisting of fields which map to dynamically typed values.',
      },
    ),
  },
  'StructSchema',
  { ref: 'Struct' },
)

export type Struct = Static<typeof StructSchema>

export const ScriptExecutionResultSchema = Type.Object(
  { returnValue: Type.Optional(ValueSchema) },
  { ref: 'ScriptExecutionResult', description: 'The result of an execution.' },
)

export type ScriptExecutionResult = Static<typeof ScriptExecutionResultSchema>

export const ExecuteStreamResponseSchema = Type.Object(
  { result: Type.Optional(ScriptExecutionResultSchema) },
  {
    ref: 'ExecuteStreamResponse',
    description: 'The response for executing or debugging a function in an Apps Script project.',
  },
)

export type ExecuteStreamResponse = Static<typeof ExecuteStreamResponseSchema>

export const ScriptStackTraceElementSchema = Type.Object(
  {
    function: Type.Optional(Type.String({ description: 'The name of the function that failed.' })),
    lineNumber: Type.Optional(
      Type.Integer({ description: 'The line number where the script failed.' }),
    ),
  },
  {
    ref: 'ScriptStackTraceElement',
    description: 'A stack trace through the script that shows where the execution failed.',
  },
)

export type ScriptStackTraceElement = Static<typeof ScriptStackTraceElementSchema>

export const ExecutionErrorSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({
        description:
          "The error message thrown by Apps Script, usually localized into the user's language.",
      }),
    ),
    errorType: Type.Optional(
      Type.String({
        description:
          'The error type, for example `TypeError` or `ReferenceError`. If the error type is unavailable, this field is not included.',
      }),
    ),
    scriptStackTraceElements: Type.Optional(
      Type.Array(ScriptStackTraceElementSchema, {
        description:
          'An array of objects that provide a stack trace through the script to show where the execution failed, with the deepest call first.',
      }),
    ),
  },
  {
    ref: 'ExecutionError',
    description:
      "An object that provides information about the nature of an error resulting from an attempted execution of a script function using the Apps Script API. If a run call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains a Status object. The `Status` object's `details` field contains an array with a single one of these `ExecutionError` objects.",
  },
)

export type ExecutionError = Static<typeof ExecutionErrorSchema>

export const ExecutionRequestSchema = Type.Object(
  {
    devMode: Type.Optional(
      Type.Boolean({
        description:
          'If `true` and the user is an owner of the script, the script runs at the most recently saved version rather than the version deployed for use with the Apps Script API. Optional; default is `false`.',
      }),
    ),
    function: Type.Optional(
      Type.String({
        description:
          'The name of the function to execute in the given script. The name does not include parentheses or parameters. It can reference a function in an included library such as `Library.libFunction1`.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'The parameters to be passed to the function being executed. The object type for each parameter should match the expected type in Apps Script. Parameters cannot be Apps Script-specific object types (such as a `Document` or a `Calendar`); they can only be primitive types such as `string`, `number`, `array`, `object`, or `boolean`. Optional.',
      }),
    ),
    sessionState: Type.Optional(
      Type.String({
        description:
          '*Deprecated*. For use with Android add-ons only. An ID that represents the user\'s current session in the Android app for Google Docs or Sheets, included as extra data in the [Intent](https://developer.android.com/guide/components/intents-filters.html) that launches the add-on. When an Android add-on is run with a session state, it gains the privileges of a [bound](https://developers.google.com/apps-script/guides/bound) script—that is, it can access information like the user\'s current cursor position (in Docs) or selected cell (in Sheets). To retrieve the state, call `Intent.getStringExtra("com.google.android.apps.docs.addons.SessionState")`. Optional.',
      }),
    ),
  },
  {
    ref: 'ExecutionRequest',
    description:
      'A request to run the function in a script. The script is identified by the specified `script_id`. Executing a function on a script returns results based on the implementation of the script.',
  },
)

export type ExecutionRequest = Static<typeof ExecutionRequestSchema>

export const ExecutionResponseSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Any({
        description:
          'The return value of the script function. The type matches the object type returned in Apps Script. Functions called using the Apps Script API cannot return Apps Script-specific objects (such as a `Document` or a `Calendar`); they can only return primitive types such as a `string`, `number`, `array`, `object`, or `boolean`.',
      }),
    ),
  },
  {
    ref: 'ExecutionResponse',
    description:
      "An object that provides the return value of a function executed using the Apps Script API. If the script function returns successfully, the response body's response field contains this `ExecutionResponse` object.",
  },
)

export type ExecutionResponse = Static<typeof ExecutionResponseSchema>

export const GoogleAppsScriptTypeProcessSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({ description: 'Duration the execution spent executing.' }),
    ),
    functionName: Type.Optional(
      Type.String({ description: 'Name of the function the started the execution.' }),
    ),
    processStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROCESS_STATUS_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('PAUSED'),
          Type.Literal('COMPLETED'),
          Type.Literal('CANCELED'),
          Type.Literal('FAILED'),
          Type.Literal('TIMED_OUT'),
          Type.Literal('UNKNOWN'),
          Type.Literal('DELAYED'),
        ],
        { description: 'The executions status.' },
      ),
    ),
    processType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROCESS_TYPE_UNSPECIFIED'),
          Type.Literal('ADD_ON'),
          Type.Literal('EXECUTION_API'),
          Type.Literal('TIME_DRIVEN'),
          Type.Literal('TRIGGER'),
          Type.Literal('WEBAPP'),
          Type.Literal('EDITOR'),
          Type.Literal('SIMPLE_TRIGGER'),
          Type.Literal('MENU'),
          Type.Literal('BATCH_TASK'),
        ],
        { description: 'The executions type.' },
      ),
    ),
    projectName: Type.Optional(Type.String({ description: 'Name of the script being executed.' })),
    startTime: Type.Optional(Type.String({ description: 'Time the execution started.' })),
    userAccessLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_ACCESS_LEVEL_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('READ'),
          Type.Literal('WRITE'),
          Type.Literal('OWNER'),
        ],
        { description: 'The executing users access level to the script.' },
      ),
    ),
  },
  {
    ref: 'GoogleAppsScriptTypeProcess',
    description:
      'Representation of a single script process execution that was started from the script editor, a trigger, an application, or using the Apps Script API. This is distinct from the `Operation` resource, which only represents executions started via the Apps Script API.',
  },
)

export type GoogleAppsScriptTypeProcess = Static<typeof GoogleAppsScriptTypeProcessSchema>

export const ListDeploymentsResponseSchema = Type.Object(
  {
    deployments: Type.Optional(
      Type.Array(DeploymentSchema, { description: 'The list of deployments.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token that can be used in the next call to get the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListDeploymentsResponse',
    description: 'Response with the list of deployments for the specified Apps Script project.',
  },
)

export type ListDeploymentsResponse = Static<typeof ListDeploymentsResponseSchema>

export const ListScriptProcessesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token for the next page of results. If empty, there are no more pages remaining.',
      }),
    ),
    processes: Type.Optional(
      Type.Array(GoogleAppsScriptTypeProcessSchema, {
        description: 'List of processes matching request parameters.',
      }),
    ),
  },
  {
    ref: 'ListScriptProcessesResponse',
    description: 'Response with the list of Process resources.',
  },
)

export type ListScriptProcessesResponse = Static<typeof ListScriptProcessesResponseSchema>

export const ListUserProcessesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token for the next page of results. If empty, there are no more pages remaining.',
      }),
    ),
    processes: Type.Optional(
      Type.Array(GoogleAppsScriptTypeProcessSchema, {
        description: 'List of processes matching request parameters.',
      }),
    ),
  },
  { ref: 'ListUserProcessesResponse', description: 'Response with the list of Process resources.' },
)

export type ListUserProcessesResponse = Static<typeof ListUserProcessesResponseSchema>

export const VersionSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'When the version was created.' })),
    description: Type.Optional(Type.String({ description: 'The description for this version.' })),
    scriptId: Type.Optional(Type.String({ description: "The script project's Drive ID." })),
    versionNumber: Type.Optional(
      Type.Integer({
        description:
          'The incremental ID that is created by Apps Script when a version is created. This is system assigned number and is immutable once created.',
      }),
    ),
  },
  {
    ref: 'Version',
    description:
      'A resource representing a script project version. A version is a "snapshot" of a script project and is similar to a read-only branched release. When creating deployments, the version to use must be specified.',
  },
)

export type Version = Static<typeof VersionSchema>

export const ListVersionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The token use to fetch the next page of records. if not exist in the response, that means no more versions to list.',
      }),
    ),
    versions: Type.Optional(Type.Array(VersionSchema, { description: 'The list of versions.' })),
  },
  {
    ref: 'ListVersionsResponse',
    description: 'Response with the list of the versions for the specified script project.',
  },
)

export type ListVersionsResponse = Static<typeof ListVersionsResponseSchema>

export const MetricsValueSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'Required field indicating the end time of the interval.' }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'Required field indicating the start time of the interval.' }),
    ),
    value: Type.Optional(
      Type.String({ description: 'Indicates the number of executions counted.' }),
    ),
  },
  { ref: 'MetricsValue', description: 'Metrics value that holds number of executions counted.' },
)

export type MetricsValue = Static<typeof MetricsValueSchema>

export const MetricsSchema = Type.Object(
  {
    activeUsers: Type.Optional(
      Type.Array(MetricsValueSchema, { description: 'Number of active users.' }),
    ),
    failedExecutions: Type.Optional(
      Type.Array(MetricsValueSchema, { description: 'Number of failed executions.' }),
    ),
    totalExecutions: Type.Optional(
      Type.Array(MetricsValueSchema, { description: 'Number of total executions.' }),
    ),
  },
  {
    ref: 'Metrics',
    description:
      'Resource containing usage stats for a given script, based on the supplied filter and mask present in the request.',
  },
)

export type Metrics = Static<typeof MetricsSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description:
          'The status code. For this API, this value either: - 10, indicating a `SCRIPT_TIMEOUT` error, - 3, indicating an `INVALID_ARGUMENT` error, or - 1, indicating a `CANCELLED` execution. ',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'An array that contains a single ExecutionError object that provides information about the nature of the error.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which is in English. Any user-facing error message is localized and sent in the details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      "If a `run` call succeeds but the script function (or Apps Script itself) throws an exception, the response body's error field contains this `Status` object.",
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'This field indicates whether the script execution has completed. A completed execution has a populated `response` field containing the ExecutionResponse from function that was executed.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            "If the script function returns successfully, this field contains an ExecutionResponse object with the function's return value.",
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      "A representation of an execution of an Apps Script function started with run. The execution response does not arrive until the function finishes executing. The maximum execution runtime is listed in the [Apps Script quotas guide](/apps-script/guides/services/quotas#current_limitations). After execution has started, it can have one of four outcomes: - If the script function returns successfully, the response field contains an ExecutionResponse object with the function's return value in the object's `result` field. - If the script function (or Apps Script itself) throws an exception, the error field contains a Status object. The `Status` object's `details` field contains an array with a single ExecutionError object that provides information about the nature of the error. - If the execution has not yet completed, the done field is `false` and the neither the `response` nor `error` fields are present. - If the `run` call itself fails (for example, because of a malformed request or an authorization error), the method returns an HTTP response code in the 4XX range with a different format for the response body. Client libraries automatically convert a 4XX response into an exception class. ",
  },
)

export type Operation = Static<typeof OperationSchema>

export const ProjectSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'When the script was created.' })),
    creator: Type.Optional(GoogleAppsScriptTypeUserSchema),
    lastModifyUser: Type.Optional(GoogleAppsScriptTypeUserSchema),
    parentId: Type.Optional(
      Type.String({
        description:
          "The parent's Drive ID that the script will be attached to. This is usually the ID of a Google Document or Google Sheet. This filed is optional, and if not set, a stand-alone script will be created.",
      }),
    ),
    scriptId: Type.Optional(Type.String({ description: "The script project's Drive ID." })),
    title: Type.Optional(Type.String({ description: 'The title for the project.' })),
    updateTime: Type.Optional(Type.String({ description: 'When the script was last updated.' })),
  },
  { ref: 'Project', description: 'The script project resource.' },
)

export type Project = Static<typeof ProjectSchema>

export const UpdateDeploymentRequestSchema = Type.Object(
  { deploymentConfig: Type.Optional(DeploymentConfigSchema) },
  {
    ref: 'UpdateDeploymentRequest',
    description: 'Request with deployment information to update an existing deployment.',
  },
)

export type UpdateDeploymentRequest = Static<typeof UpdateDeploymentRequestSchema>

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
