import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const BreadcrumbSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description:
          'An action representing the breadcrumb. You can set a custom action or use one of the built-in: click, submit, navigation, request, error.',
      }),
    ),
    dateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time in UTC of the breadcrumb. If no date and time is provided, we will use the current date and time in UTC.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A message representing the breadcrumb. This should elaborate on the action.',
      }),
    ),
    severity: Type.Optional(
      Type.String({
        description:
          'An enum value representing the severity of this breadcrumb. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal.',
      }),
    ),
  },
  { ref: 'Breadcrumb', description: 'A breadcrumb represent a step preceding a log message.' },
)

export type Breadcrumb = Static<typeof BreadcrumbSchema>

export const CreateBulkMessageResultSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The location of the created message if StatusCode equals Created.',
      }),
    ),
    statusCode: Type.Optional(
      Type.Integer({
        description:
          'Status code of the individual messages as if it were being created through the non-bulk endpoint.\r\nIf a message was succesfully created, the status code will be 201 and location will contain an URL.\r\nIf a message was ignored, the status code will be 200 and the location will be empty.',
      }),
    ),
  },
  { ref: 'CreateBulkMessageResult' },
)

export type CreateBulkMessageResult = Static<typeof CreateBulkMessageResultSchema>

export const CreateDeploymentSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When was this deployment created in UTC. Defaults to current time if not specified.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 8192,
        description: 'Optional description of this deployment. Can be markdown or clear text.',
      }),
    ),
    logId: Type.Optional(
      Type.String({
        description:
          'As default, deployments are attached all logs of the organization. If you want a deployment to\r\nattach to a single log only, set this to the ID of that log.',
      }),
    ),
    userEmail: Type.Optional(
      Type.String({
        format: 'email',
        maxLength: 320,
        description:
          'The email of the person responsible for creating this deployment. This can be the email taken from\r\nyour deployment server (like Azure DevOps or Octopus).',
      }),
    ),
    userName: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'The name of the person responsible for creating this deployment. This can be the name taken from\r\nyour deployment server (like Azure DevOps or Octopus).',
      }),
    ),
    version: Type.String({
      maxLength: 256,
      description:
        'The version number of this deployment. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    }),
  },
  { ref: 'CreateDeployment' },
)

export type CreateDeployment = Static<typeof CreateDeploymentSchema>

export const CreateDeploymentResultSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({ format: 'uri', description: 'The location of the created deployment.' }),
    ),
  },
  { ref: 'CreateDeploymentResult' },
)

export type CreateDeploymentResult = Static<typeof CreateDeploymentResultSchema>

export const CreateHeartbeatSchema = Type.Object(
  {
    application: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'Optional string to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log.\r\nIf not set, the application name "Heartbeats" will be set on all log messages generated from this heartbeat.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        maxLength: 8192,
        description:
          'If result is "Degraded" or "Unhealthy" you can use this property to specify why.',
      }),
    ),
    result: Type.Optional(
      Type.String({
        maxLength: 9,
        description:
          'The result of this heartbeat. Can be "Healthy, "Degraded", or "Unhealthy". Defaults to "Healthy"',
      }),
    ),
    took: Type.Optional(
      Type.Integer({
        description:
          'Optional long for specifying how many milliseconds it took to execute the task resulting in this heartbeat. This can be used to get a better overview\r\nof how long a scheduled task or service is running or to figure out if the grace period should be increased.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'Optional string to identify which version of your application logged this message. If not specified, any errors, warnings, or information messages will get\r\nthe newest version number created through deployment tracking as with normal log messages.',
      }),
    ),
  },
  { ref: 'CreateHeartbeat' },
)

export type CreateHeartbeat = Static<typeof CreateHeartbeatSchema>

export const CreateLogSchema = Type.Object(
  { name: Type.String({ maxLength: 256, description: 'Name of the new log.' }) },
  { ref: 'CreateLog' },
)

export type CreateLog = Static<typeof CreateLogSchema>

export const CreateLogResultSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({ format: 'uri', description: 'The location of the created log.' }),
    ),
  },
  { ref: 'CreateLogResult' },
)

export type CreateLogResult = Static<typeof CreateLogResultSchema>

export const ItemSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key of the item.' })),
    value: Type.Optional(Type.String({ description: 'The value of the item.' })),
  },
  { ref: 'Item', description: 'Represents a key value pair.' },
)

export type Item = Static<typeof ItemSchema>

export const CreateMessageSchema = Type.Object(
  {
    application: Type.Optional(
      Type.String({
        description:
          'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
      }),
    ),
    breadcrumbs: Type.Optional(
      Type.Array(BreadcrumbSchema, {
        description: 'A list of breadcrumbs preceding this log message.',
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.\r\nWhen logging through a logging framework, this field will be provided by the framework and not something that needs to be set manually.',
      }),
    ),
    code: Type.Optional(
      Type.String({
        description:
          "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
      }),
    ),
    cookies: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
      }),
    ),
    correlationId: Type.Optional(
      Type.String({
        description:
          'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
      }),
    ),
    data: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
      }),
    ),
    dateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
      }),
    ),
    detail: Type.Optional(
      Type.String({
        description:
          "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
      }),
    ),
    form: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
      }),
    ),
    hostname: Type.Optional(
      Type.String({ description: 'The hostname of the server logging the message.' }),
    ),
    method: Type.Optional(
      Type.String({
        description:
          "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
      }),
    ),
    queryString: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
      }),
    ),
    serverVariables: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
      }),
    ),
    severity: Type.Optional(
      Type.String({
        description:
          'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description: 'The source of the code logging the message. This could be the assembly name.',
      }),
    ),
    statusCode: Type.Optional(
      Type.Integer({
        description:
          'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The textual title or headline of the message to log.' }),
    ),
    titleTemplate: Type.Optional(
      Type.String({
        description:
          'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
      }),
    ),
    user: Type.Optional(
      Type.String({
        description:
          'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
      }),
    ),
  },
  { ref: 'CreateMessage' },
)

export type CreateMessage = Static<typeof CreateMessageSchema>

export const CreateMessageResultSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({ format: 'uri', description: 'The location of the created message.' }),
    ),
  },
  { ref: 'CreateMessageResult' },
)

export type CreateMessageResult = Static<typeof CreateMessageResultSchema>

export const DeploymentSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({ format: 'date-time', description: 'When was this deployment created.' }),
    ),
    createdBy: Type.Optional(
      Type.String({
        description:
          'The elmah.io id of the user creating this deployment. Since deployments are created on a subscription,\r\nthe CreatedBy will contain the id of the user with the subscription.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Sescription of this deployment in markdown or clear text.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of this deployment.' })),
    logId: Type.Optional(
      Type.String({
        description:
          'If the deployment is attached a single log, this property is set to the ID of that log.\r\nIf null, the deployment is attached all logs on the organization.',
      }),
    ),
    userEmail: Type.Optional(
      Type.String({
        description: 'The email of the person responsible for creating this deployment.',
      }),
    ),
    userName: Type.Optional(
      Type.String({
        description: 'The name of the person responsible for creating this deployment.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'The version number of this deployment. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
      }),
    ),
  },
  { ref: 'Deployment' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const LogSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({
        description:
          'Color of the log. The color will always be one of the following (green being the default):\r\ngreen, lightgreen, lime, yellow, orange, deeporange, red, pink, purple, deeppurple, blue, lightblue',
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'Returns true if the log is currently disabled. A log can be disabled either through the API\r\nor in the elmah.io UI.',
      }),
    ),
    environmentName: Type.Optional(
      Type.String({
        description:
          'Environment name this log is in or "Other" if not in an environment.\r\n"Other" is chosen over null to mimic the experience in the elmah.io UI.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of the log.' })),
    name: Type.Optional(Type.String({ description: 'Name of the log.' })),
  },
  { ref: 'Log' },
)

export type Log = Static<typeof LogSchema>

export const MessageSchema = Type.Object(
  {
    application: Type.Optional(
      Type.String({
        description:
          'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
      }),
    ),
    breadcrumbs: Type.Optional(
      Type.Array(BreadcrumbSchema, {
        description: 'A list of breadcrumbs preceding this log message.',
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.',
      }),
    ),
    code: Type.Optional(
      Type.String({
        description:
          "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
      }),
    ),
    cookies: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
      }),
    ),
    correlationId: Type.Optional(
      Type.String({
        description:
          'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
      }),
    ),
    data: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
      }),
    ),
    dateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
      }),
    ),
    detail: Type.Optional(
      Type.String({
        description:
          "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
      }),
    ),
    form: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
      }),
    ),
    hostname: Type.Optional(
      Type.String({ description: 'The hostname of the server logging the message.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of this message.' })),
    method: Type.Optional(
      Type.String({
        description:
          "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
      }),
    ),
    queryString: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
      }),
    ),
    serverVariables: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
      }),
    ),
    severity: Type.Optional(
      Type.String({
        description:
          'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description: 'The source of the code logging the message. This could be the assembly name.',
      }),
    ),
    statusCode: Type.Optional(
      Type.Integer({
        description:
          'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The textual title or headline of the message to log.' }),
    ),
    titleTemplate: Type.Optional(
      Type.String({
        description:
          'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
      }),
    ),
    user: Type.Optional(
      Type.String({
        description:
          'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
      }),
    ),
  },
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const MessageOverviewSchema = Type.Object(
  {
    application: Type.Optional(
      Type.String({
        description:
          'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
      }),
    ),
    breadcrumbs: Type.Optional(
      Type.Array(BreadcrumbSchema, {
        description: 'A list of breadcrumbs preceding this log message.',
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.',
      }),
    ),
    code: Type.Optional(
      Type.String({
        description:
          "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
      }),
    ),
    cookies: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
      }),
    ),
    correlationId: Type.Optional(
      Type.String({
        description:
          'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
      }),
    ),
    data: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
      }),
    ),
    dateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
      }),
    ),
    detail: Type.Optional(
      Type.String({
        description:
          "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
      }),
    ),
    form: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
      }),
    ),
    hostname: Type.Optional(
      Type.String({ description: 'The hostname of the server logging the message.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of this message.' })),
    method: Type.Optional(
      Type.String({
        description:
          "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
      }),
    ),
    queryString: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
      }),
    ),
    serverVariables: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
      }),
    ),
    severity: Type.Optional(
      Type.String({
        description:
          'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description: 'The source of the code logging the message. This could be the assembly name.',
      }),
    ),
    statusCode: Type.Optional(
      Type.Integer({
        description:
          'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The textual title or headline of the message to log.' }),
    ),
    titleTemplate: Type.Optional(
      Type.String({
        description:
          'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
      }),
    ),
    user: Type.Optional(
      Type.String({
        description:
          'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
      }),
    ),
  },
  { ref: 'MessageOverview' },
)

export type MessageOverview = Static<typeof MessageOverviewSchema>

export const MessagesResultSchema = Type.Object(
  {
    messages: Type.Optional(Type.Array(MessageOverviewSchema, { description: 'Log messages.' })),
    total: Type.Optional(Type.Integer({ description: 'The total number of log messages found.' })),
  },
  { ref: 'MessagesResult' },
)

export type MessagesResult = Static<typeof MessagesResultSchema>

export const SearchSchema = Type.Object(
  {
    from: Type.Optional(
      Type.String({ format: 'date-time', description: 'Search from this date.' }),
    ),
    query: Type.Optional(Type.String({ description: 'Lucene query.' })),
    to: Type.Optional(Type.String({ format: 'date-time', description: 'Search to this date.' })),
  },
  { ref: 'Search' },
)

export type Search = Static<typeof SearchSchema>

export const UptimeCheckSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the uptime check.' })),
    name: Type.Optional(Type.String({ description: 'Name of the uptime check.' })),
    status: Type.Optional(Type.String({ description: 'Current status of the uptime check.' })),
    url: Type.Optional(Type.String({ description: 'Url of the uptime check.' })),
  },
  { ref: 'UptimeCheck' },
)

export type UptimeCheck = Static<typeof UptimeCheckSchema>

export const ApiKeySecurityScheme = {
  description:
    'All requests on the elmah.io API needs to include an API key. The API key can be provided as part of the query string or as a request header. The name of the API key needs to be <code>api_key</code>.<br/><br/>Additional resources:<br/><ul><li>[Where is my API key?](https://docs.elmah.io/where-is-my-api-key/)</li><li>[How to configure API key permissions](https://docs.elmah.io/how-to-configure-api-key-permissions/)</li></ul>',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}

export const SearchRequestBody = {
  content: {
    'application/*+json': { schema: resolver(toStandardSchemaV1(SearchSchema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(SearchSchema)) },
    'application/json-patch+json': { schema: resolver(toStandardSchemaV1(SearchSchema)) },
    'text/json': { schema: resolver(toStandardSchemaV1(SearchSchema)) },
  },
  description: 'A search object containing query, time filters etc.',
}
