import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BreadcrumbSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description(
          'An action representing the breadcrumb. You can set a custom action or use one of the built-in: click, submit, navigation, request, error.',
        ),
      ),
      dateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time in UTC of the breadcrumb. If no date and time is provided, we will use the current date and time in UTC.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A message representing the breadcrumb. This should elaborate on the action.',
        ),
      ),
      severity: v.pipe(
        v.string(),
        v.description(
          'An enum value representing the severity of this breadcrumb. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal.',
        ),
      ),
    }),
  ),
  v.description('A breadcrumb represent a step preceding a log message.'),
)

export type Breadcrumb = v.InferOutput<typeof BreadcrumbSchema>

export const CreateBulkMessageResultSchema = v.partial(
  v.object({
    location: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The location of the created message if StatusCode equals Created.'),
    ),
    statusCode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Status code of the individual messages as if it were being created through the non-bulk endpoint.\r\nIf a message was succesfully created, the status code will be 201 and location will contain an URL.\r\nIf a message was ignored, the status code will be 200 and the location will be empty.',
      ),
    ),
  }),
)

export type CreateBulkMessageResult = v.InferOutput<typeof CreateBulkMessageResultSchema>

export const CreateDeploymentSchema = v.object({
  created: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'When was this deployment created in UTC. Defaults to current time if not specified.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(8192)),
      v.description('Optional description of this deployment. Can be markdown or clear text.'),
    ),
  ),
  logId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'As default, deployments are attached all logs of the organization. If you want a deployment to\r\nattach to a single log only, set this to the ID of that log.',
      ),
    ),
  ),
  userEmail: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email(), v.maxCodePoints(320)),
      v.description(
        'The email of the person responsible for creating this deployment. This can be the email taken from\r\nyour deployment server (like Azure DevOps or Octopus).',
      ),
    ),
  ),
  userName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(256)),
      v.description(
        'The name of the person responsible for creating this deployment. This can be the name taken from\r\nyour deployment server (like Azure DevOps or Octopus).',
      ),
    ),
  ),
  version: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(256)),
    v.description(
      'The version number of this deployment. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    ),
  ),
})

export type CreateDeployment = v.InferOutput<typeof CreateDeploymentSchema>

export const CreateDeploymentResultSchema = v.partial(
  v.object({
    location: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The location of the created deployment.'),
    ),
  }),
)

export type CreateDeploymentResult = v.InferOutput<typeof CreateDeploymentResultSchema>

export const CreateHeartbeatSchema = v.partial(
  v.object({
    application: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(256)),
      v.description(
        'Optional string to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log.\r\nIf not set, the application name "Heartbeats" will be set on all log messages generated from this heartbeat.',
      ),
    ),
    reason: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(8192)),
      v.description(
        'If result is "Degraded" or "Unhealthy" you can use this property to specify why.',
      ),
    ),
    result: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(9)),
      v.description(
        'The result of this heartbeat. Can be "Healthy, "Degraded", or "Unhealthy". Defaults to "Healthy"',
      ),
    ),
    took: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Optional long for specifying how many milliseconds it took to execute the task resulting in this heartbeat. This can be used to get a better overview\r\nof how long a scheduled task or service is running or to figure out if the grace period should be increased.',
      ),
    ),
    version: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(256)),
      v.description(
        'Optional string to identify which version of your application logged this message. If not specified, any errors, warnings, or information messages will get\r\nthe newest version number created through deployment tracking as with normal log messages.',
      ),
    ),
  }),
)

export type CreateHeartbeat = v.InferOutput<typeof CreateHeartbeatSchema>

export const CreateLogSchema = v.object({
  name: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Name of the new log.')),
})

export type CreateLog = v.InferOutput<typeof CreateLogSchema>

export const CreateLogResultSchema = v.partial(
  v.object({
    location: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The location of the created log.'),
    ),
  }),
)

export type CreateLogResult = v.InferOutput<typeof CreateLogResultSchema>

export const ItemSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The key of the item.')),
      value: v.pipe(v.string(), v.description('The value of the item.')),
    }),
  ),
  v.description('Represents a key value pair.'),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const CreateMessageSchema = v.partial(
  v.object({
    application: v.pipe(
      v.string(),
      v.description(
        'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
      ),
    ),
    breadcrumbs: v.pipe(
      v.array(BreadcrumbSchema),
      v.description('A list of breadcrumbs preceding this log message.'),
    ),
    category: v.pipe(
      v.string(),
      v.description(
        'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.\r\nWhen logging through a logging framework, this field will be provided by the framework and not something that needs to be set manually.',
      ),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
      ),
    ),
    cookies: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
      ),
    ),
    correlationId: v.pipe(
      v.string(),
      v.description(
        'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
      ),
    ),
    data: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
      ),
    ),
    dateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
      ),
    ),
    detail: v.pipe(
      v.string(),
      v.description(
        "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
      ),
    ),
    form: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
      ),
    ),
    hostname: v.pipe(v.string(), v.description('The hostname of the server logging the message.')),
    method: v.pipe(
      v.string(),
      v.description(
        "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
      ),
    ),
    queryString: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
      ),
    ),
    serverVariables: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
      ),
    ),
    severity: v.pipe(
      v.string(),
      v.description(
        'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
      ),
    ),
    source: v.pipe(
      v.string(),
      v.description('The source of the code logging the message. This could be the assembly name.'),
    ),
    statusCode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('The textual title or headline of the message to log.'),
    ),
    titleTemplate: v.pipe(
      v.string(),
      v.description(
        'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description(
        'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
      ),
    ),
    version: v.pipe(
      v.string(),
      v.description(
        'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
      ),
    ),
  }),
)

export type CreateMessage = v.InferOutput<typeof CreateMessageSchema>

export const CreateMessageResultSchema = v.partial(
  v.object({
    location: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The location of the created message.'),
    ),
  }),
)

export type CreateMessageResult = v.InferOutput<typeof CreateMessageResultSchema>

export const DeploymentSchema = v.partial(
  v.object({
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When was this deployment created.'),
    ),
    createdBy: v.pipe(
      v.string(),
      v.description(
        'The elmah.io id of the user creating this deployment. Since deployments are created on a subscription,\r\nthe CreatedBy will contain the id of the user with the subscription.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('Sescription of this deployment in markdown or clear text.'),
    ),
    id: v.pipe(v.string(), v.description('The ID of this deployment.')),
    logId: v.pipe(
      v.string(),
      v.description(
        'If the deployment is attached a single log, this property is set to the ID of that log.\r\nIf null, the deployment is attached all logs on the organization.',
      ),
    ),
    userEmail: v.pipe(
      v.string(),
      v.description('The email of the person responsible for creating this deployment.'),
    ),
    userName: v.pipe(
      v.string(),
      v.description('The name of the person responsible for creating this deployment.'),
    ),
    version: v.pipe(
      v.string(),
      v.description(
        'The version number of this deployment. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
      ),
    ),
  }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const LogSchema = v.partial(
  v.object({
    color: v.pipe(
      v.string(),
      v.description(
        'Color of the log. The color will always be one of the following (green being the default):\r\ngreen, lightgreen, lime, yellow, orange, deeporange, red, pink, purple, deeppurple, blue, lightblue',
      ),
    ),
    disabled: v.pipe(
      v.boolean(),
      v.description(
        'Returns true if the log is currently disabled. A log can be disabled either through the API\r\nor in the elmah.io UI.',
      ),
    ),
    environmentName: v.pipe(
      v.string(),
      v.description(
        'Environment name this log is in or "Other" if not in an environment.\r\n"Other" is chosen over null to mimic the experience in the elmah.io UI.',
      ),
    ),
    id: v.pipe(v.string(), v.description('ID of the log.')),
    name: v.pipe(v.string(), v.description('Name of the log.')),
  }),
)

export type Log = v.InferOutput<typeof LogSchema>

export const MessageSchema = v.partial(
  v.object({
    application: v.pipe(
      v.string(),
      v.description(
        'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
      ),
    ),
    breadcrumbs: v.pipe(
      v.array(BreadcrumbSchema),
      v.description('A list of breadcrumbs preceding this log message.'),
    ),
    category: v.pipe(
      v.string(),
      v.description(
        'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.',
      ),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
      ),
    ),
    cookies: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
      ),
    ),
    correlationId: v.pipe(
      v.string(),
      v.description(
        'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
      ),
    ),
    data: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
      ),
    ),
    dateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
      ),
    ),
    detail: v.pipe(
      v.string(),
      v.description(
        "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
      ),
    ),
    form: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
      ),
    ),
    hostname: v.pipe(v.string(), v.description('The hostname of the server logging the message.')),
    id: v.pipe(v.string(), v.description('The ID of this message.')),
    method: v.pipe(
      v.string(),
      v.description(
        "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
      ),
    ),
    queryString: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
      ),
    ),
    serverVariables: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
      ),
    ),
    severity: v.pipe(
      v.string(),
      v.description(
        'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
      ),
    ),
    source: v.pipe(
      v.string(),
      v.description('The source of the code logging the message. This could be the assembly name.'),
    ),
    statusCode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('The textual title or headline of the message to log.'),
    ),
    titleTemplate: v.pipe(
      v.string(),
      v.description(
        'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description(
        'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
      ),
    ),
    version: v.pipe(
      v.string(),
      v.description(
        'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
      ),
    ),
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageOverviewSchema = v.partial(
  v.object({
    application: v.pipe(
      v.string(),
      v.description(
        'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
      ),
    ),
    breadcrumbs: v.pipe(
      v.array(BreadcrumbSchema),
      v.description('A list of breadcrumbs preceding this log message.'),
    ),
    category: v.pipe(
      v.string(),
      v.description(
        'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.',
      ),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
      ),
    ),
    cookies: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
      ),
    ),
    correlationId: v.pipe(
      v.string(),
      v.description(
        'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
      ),
    ),
    data: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
      ),
    ),
    dateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
      ),
    ),
    detail: v.pipe(
      v.string(),
      v.description(
        "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
      ),
    ),
    form: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
      ),
    ),
    hostname: v.pipe(v.string(), v.description('The hostname of the server logging the message.')),
    id: v.pipe(v.string(), v.description('The ID of this message.')),
    method: v.pipe(
      v.string(),
      v.description(
        "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
      ),
    ),
    queryString: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
      ),
    ),
    serverVariables: v.pipe(
      v.array(ItemSchema),
      v.description(
        'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
      ),
    ),
    severity: v.pipe(
      v.string(),
      v.description(
        'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
      ),
    ),
    source: v.pipe(
      v.string(),
      v.description('The source of the code logging the message. This could be the assembly name.'),
    ),
    statusCode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('The textual title or headline of the message to log.'),
    ),
    titleTemplate: v.pipe(
      v.string(),
      v.description(
        'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description(
        'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
      ),
    ),
    version: v.pipe(
      v.string(),
      v.description(
        'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
      ),
    ),
  }),
)

export type MessageOverview = v.InferOutput<typeof MessageOverviewSchema>

export const MessagesResultSchema = v.partial(
  v.object({
    messages: v.pipe(v.array(MessageOverviewSchema), v.description('Log messages.')),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of log messages found.'),
    ),
  }),
)

export type MessagesResult = v.InferOutput<typeof MessagesResultSchema>

export const SearchSchema = v.partial(
  v.object({
    from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Search from this date.'),
    ),
    query: v.pipe(v.string(), v.description('Lucene query.')),
    to: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Search to this date.'),
    ),
  }),
)

export type Search = v.InferOutput<typeof SearchSchema>

export const UptimeCheckSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('ID of the uptime check.')),
    name: v.pipe(v.string(), v.description('Name of the uptime check.')),
    status: v.pipe(v.string(), v.description('Current status of the uptime check.')),
    url: v.pipe(v.string(), v.description('Url of the uptime check.')),
  }),
)

export type UptimeCheck = v.InferOutput<typeof UptimeCheckSchema>

export const ApiKeySecurityScheme = {
  description:
    'All requests on the elmah.io API needs to include an API key. The API key can be provided as part of the query string or as a request header. The name of the API key needs to be <code>api_key</code>.<br/><br/>Additional resources:<br/><ul><li>[Where is my API key?](https://docs.elmah.io/where-is-my-api-key/)</li><li>[How to configure API key permissions](https://docs.elmah.io/how-to-configure-api-key-permissions/)</li></ul>',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}

export const SearchRequestBody = {
  content: {
    'application/*+json': { schema: SearchSchema },
    'application/json': { schema: SearchSchema },
    'application/json-patch+json': { schema: SearchSchema },
    'text/json': { schema: SearchSchema },
  },
  description: 'A search object containing query, time filters etc.',
}

export const getV3DeploymentsHandler = defineHandler({ response: v.array(DeploymentSchema) })

export const postV3DeploymentsHandler = defineHandler({
  json: CreateDeploymentSchema,
  response: CreateDeploymentResultSchema,
})

export const getV3DeploymentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DeploymentSchema,
})

export const deleteV3DeploymentsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postV3HeartbeatsLogIdIdHandler = defineHandler({
  param: v.object({ id: v.string(), logId: v.string() }),
  json: CreateHeartbeatSchema,
})

export const getV3LogsHandler = defineHandler({ response: v.array(LogSchema) })

export const postV3LogsHandler = defineHandler({
  json: CreateLogSchema,
  response: CreateLogResultSchema,
})

export const getV3LogsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LogSchema,
})

export const getV3LogsIdDiagnoseHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(v.string()),
})

export const postV3LogsIdDisableHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postV3LogsIdEnableHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getV3MessagesLogIdHandler = defineHandler({
  param: v.object({ logId: v.string() }),
  query: v.object({
    pageIndex: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '15',
      ),
      v.metadata({ default: 15 }),
    ),
    query: v.optional(v.string()),
    from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    includeHeaders: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: MessagesResultSchema,
})

export const postV3MessagesLogIdHandler = defineHandler({
  param: v.object({ logId: v.string() }),
  json: CreateMessageSchema,
  response: CreateMessageResultSchema,
})

export const deleteV3MessagesLogIdHandler = defineHandler({
  param: v.object({ logId: v.string() }),
  json: SearchSchema,
})

export const postV3MessagesLogIdBulkHandler = defineHandler({
  param: v.object({ logId: v.string() }),
  json: v.array(CreateMessageSchema),
  response: v.array(CreateBulkMessageResultSchema),
})

export const postV3MessagesLogIdFixHandler = defineHandler({
  param: v.object({ logId: v.string() }),
  json: SearchSchema,
})

export const getV3MessagesLogIdIdHandler = defineHandler({
  param: v.object({ id: v.string(), logId: v.string() }),
  response: MessageSchema,
})

export const deleteV3MessagesLogIdIdHandler = defineHandler({
  param: v.object({ id: v.string(), logId: v.string() }),
})

export const postV3MessagesLogIdIdFixHandler = defineHandler({
  param: v.object({ id: v.string(), logId: v.string() }),
  query: v.object({
    markAllAsFixed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postV3MessagesLogIdIdHideHandler = defineHandler({
  param: v.object({ id: v.string(), logId: v.string() }),
})

export const postV3SourcemapsLogIdHandler = defineHandler({
  param: v.object({ logId: v.string() }),
  form: v.object({
    MinifiedJavaScript: v.pipe(
      v.file(),
      v.description(
        'The minified JavaScript file. Only files with an extension of .js and content type of text/javascript will be accepted.',
      ),
    ),
    Path: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(2048)),
      v.description(
        'An URL to the online minified JavaScript file. The URL can be absolute or relative but will always be converted to a relative path (no protocol, domain, and query parameters).\r\nelmah.io uses this path to lookup any lines in a JS stack trace that will need de-minification.',
      ),
    ),
    SourceMap: v.pipe(
      v.file(),
      v.description(
        'The source map file. Only files with an extension of .map and content type of application/json will be accepted.',
      ),
    ),
  }),
})

export const getV3UptimechecksHandler = defineHandler({ response: v.array(UptimeCheckSchema) })
