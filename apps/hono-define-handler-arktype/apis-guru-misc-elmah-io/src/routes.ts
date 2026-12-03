import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BreadcrumbSchema = type({
  'action?': type('string').describe(
    'An action representing the breadcrumb. You can set a custom action or use one of the built-in: click, submit, navigation, request, error.',
  ),
  'dateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time in UTC of the breadcrumb. If no date and time is provided, we will use the current date and time in UTC.',
  ),
  'message?': type('string').describe(
    'A message representing the breadcrumb. This should elaborate on the action.',
  ),
  'severity?': type('string').describe(
    'An enum value representing the severity of this breadcrumb. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal.',
  ),
}).describe('A breadcrumb represent a step preceding a log message.')

export type Breadcrumb = typeof BreadcrumbSchema.infer

export const CreateBulkMessageResultSchema = type({
  'location?': type('string.url').describe(
    'The location of the created message if StatusCode equals Created.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Status code of the individual messages as if it were being created through the non-bulk endpoint.\r\nIf a message was succesfully created, the status code will be 201 and location will contain an URL.\r\nIf a message was ignored, the status code will be 200 and the location will be empty.',
  ),
})

export type CreateBulkMessageResult = typeof CreateBulkMessageResultSchema.infer

export const CreateDeploymentSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When was this deployment created in UTC. Defaults to current time if not specified.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
    .describe('Optional description of this deployment. Can be markdown or clear text.'),
  'logId?': type('string').describe(
    'As default, deployments are attached all logs of the organization. If you want a deployment to\r\nattach to a single log only, set this to the ID of that log.',
  ),
  'userEmail?': type('string.email')
    .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
    .describe(
      'The email of the person responsible for creating this deployment. This can be the email taken from\r\nyour deployment server (like Azure DevOps or Octopus).',
    ),
  'userName?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The name of the person responsible for creating this deployment. This can be the name taken from\r\nyour deployment server (like Azure DevOps or Octopus).',
    ),
  version: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The version number of this deployment. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    ),
})

export type CreateDeployment = typeof CreateDeploymentSchema.infer

export const CreateDeploymentResultSchema = type({
  'location?': type('string.url').describe('The location of the created deployment.'),
})

export type CreateDeploymentResult = typeof CreateDeploymentResultSchema.infer

export const CreateHeartbeatSchema = type({
  'application?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Optional string to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log.\r\nIf not set, the application name "Heartbeats" will be set on all log messages generated from this heartbeat.',
    ),
  'reason?': type('string')
    .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
    .describe('If result is "Degraded" or "Unhealthy" you can use this property to specify why.'),
  'result?': type('string')
    .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))
    .describe(
      'The result of this heartbeat. Can be "Healthy, "Degraded", or "Unhealthy". Defaults to "Healthy"',
    ),
  'took?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Optional long for specifying how many milliseconds it took to execute the task resulting in this heartbeat. This can be used to get a better overview\r\nof how long a scheduled task or service is running or to figure out if the grace period should be increased.',
    ),
  'version?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Optional string to identify which version of your application logged this message. If not specified, any errors, warnings, or information messages will get\r\nthe newest version number created through deployment tracking as with normal log messages.',
    ),
})

export type CreateHeartbeat = typeof CreateHeartbeatSchema.infer

export const CreateLogSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Name of the new log.'),
})

export type CreateLog = typeof CreateLogSchema.infer

export const CreateLogResultSchema = type({
  'location?': type('string.url').describe('The location of the created log.'),
})

export type CreateLogResult = typeof CreateLogResultSchema.infer

export const ItemSchema = type({
  'key?': type('string').describe('The key of the item.'),
  'value?': type('string').describe('The value of the item.'),
}).describe('Represents a key value pair.')

export type Item = typeof ItemSchema.infer

export const CreateMessageSchema = type({
  'application?': type('string').describe(
    'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
  ),
  'breadcrumbs?': type(BreadcrumbSchema)
    .array()
    .describe('A list of breadcrumbs preceding this log message.'),
  'category?': type('string').describe(
    'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.\r\nWhen logging through a logging framework, this field will be provided by the framework and not something that needs to be set manually.',
  ),
  'code?': type('string').describe(
    "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
  ),
  'cookies?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
    ),
  'correlationId?': type('string').describe(
    'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
  ),
  'data?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
    ),
  'dateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
  ),
  'detail?': type('string').describe(
    "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
  ),
  'form?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
    ),
  'hostname?': type('string').describe('The hostname of the server logging the message.'),
  'method?': type('string').describe(
    "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
  ),
  'queryString?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
    ),
  'serverVariables?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
    ),
  'severity?': type('string').describe(
    'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
  ),
  'source?': type('string').describe(
    'The source of the code logging the message. This could be the assembly name.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
  ),
  'title?': type('string').describe('The textual title or headline of the message to log.'),
  'titleTemplate?': type('string').describe(
    'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
  ),
  'type?': type('string').describe(
    'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
  ),
  'url?': type('string').describe(
    "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
  ),
  'user?': type('string').describe(
    'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
  ),
  'version?': type('string').describe(
    'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
  ),
})

export type CreateMessage = typeof CreateMessageSchema.infer

export const CreateMessageResultSchema = type({
  'location?': type('string.url').describe('The location of the created message.'),
})

export type CreateMessageResult = typeof CreateMessageResultSchema.infer

export const DeploymentSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When was this deployment created.'),
  'createdBy?': type('string').describe(
    'The elmah.io id of the user creating this deployment. Since deployments are created on a subscription,\r\nthe CreatedBy will contain the id of the user with the subscription.',
  ),
  'description?': type('string').describe(
    'Sescription of this deployment in markdown or clear text.',
  ),
  'id?': type('string').describe('The ID of this deployment.'),
  'logId?': type('string').describe(
    'If the deployment is attached a single log, this property is set to the ID of that log.\r\nIf null, the deployment is attached all logs on the organization.',
  ),
  'userEmail?': type('string').describe(
    'The email of the person responsible for creating this deployment.',
  ),
  'userName?': type('string').describe(
    'The name of the person responsible for creating this deployment.',
  ),
  'version?': type('string').describe(
    'The version number of this deployment. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
  ),
})

export type Deployment = typeof DeploymentSchema.infer

export const LogSchema = type({
  'color?': type('string').describe(
    'Color of the log. The color will always be one of the following (green being the default):\r\ngreen, lightgreen, lime, yellow, orange, deeporange, red, pink, purple, deeppurple, blue, lightblue',
  ),
  'disabled?': type('boolean').describe(
    'Returns true if the log is currently disabled. A log can be disabled either through the API\r\nor in the elmah.io UI.',
  ),
  'environmentName?': type('string').describe(
    'Environment name this log is in or "Other" if not in an environment.\r\n"Other" is chosen over null to mimic the experience in the elmah.io UI.',
  ),
  'id?': type('string').describe('ID of the log.'),
  'name?': type('string').describe('Name of the log.'),
})

export type Log = typeof LogSchema.infer

export const MessageSchema = type({
  'application?': type('string').describe(
    'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
  ),
  'breadcrumbs?': type(BreadcrumbSchema)
    .array()
    .describe('A list of breadcrumbs preceding this log message.'),
  'category?': type('string').describe(
    'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.',
  ),
  'code?': type('string').describe(
    "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
  ),
  'cookies?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
    ),
  'correlationId?': type('string').describe(
    'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
  ),
  'data?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
    ),
  'dateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
  ),
  'detail?': type('string').describe(
    "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
  ),
  'form?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
    ),
  'hostname?': type('string').describe('The hostname of the server logging the message.'),
  'id?': type('string').describe('The ID of this message.'),
  'method?': type('string').describe(
    "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
  ),
  'queryString?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
    ),
  'serverVariables?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
    ),
  'severity?': type('string').describe(
    'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
  ),
  'source?': type('string').describe(
    'The source of the code logging the message. This could be the assembly name.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
  ),
  'title?': type('string').describe('The textual title or headline of the message to log.'),
  'titleTemplate?': type('string').describe(
    'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
  ),
  'type?': type('string').describe(
    'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
  ),
  'url?': type('string').describe(
    "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
  ),
  'user?': type('string').describe(
    'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
  ),
  'version?': type('string').describe(
    'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
  ),
})

export type Message = typeof MessageSchema.infer

export const MessageOverviewSchema = type({
  'application?': type('string').describe(
    'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
  ),
  'breadcrumbs?': type(BreadcrumbSchema)
    .array()
    .describe('A list of breadcrumbs preceding this log message.'),
  'category?': type('string').describe(
    'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.',
  ),
  'code?': type('string').describe(
    "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
  ),
  'cookies?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
    ),
  'correlationId?': type('string').describe(
    'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
  ),
  'data?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
    ),
  'dateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
  ),
  'detail?': type('string').describe(
    "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
  ),
  'form?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
    ),
  'hostname?': type('string').describe('The hostname of the server logging the message.'),
  'id?': type('string').describe('The ID of this message.'),
  'method?': type('string').describe(
    "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
  ),
  'queryString?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
    ),
  'serverVariables?': type(ItemSchema)
    .array()
    .describe(
      'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
    ),
  'severity?': type('string').describe(
    'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
  ),
  'source?': type('string').describe(
    'The source of the code logging the message. This could be the assembly name.',
  ),
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
  ),
  'title?': type('string').describe('The textual title or headline of the message to log.'),
  'titleTemplate?': type('string').describe(
    'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
  ),
  'type?': type('string').describe(
    'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
  ),
  'url?': type('string').describe(
    "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
  ),
  'user?': type('string').describe(
    'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
  ),
  'version?': type('string').describe(
    'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
  ),
})

export type MessageOverview = typeof MessageOverviewSchema.infer

export const MessagesResultSchema = type({
  'messages?': type(MessageOverviewSchema).array().describe('Log messages.'),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of log messages found.',
  ),
})

export type MessagesResult = typeof MessagesResultSchema.infer

export const SearchSchema = type({
  'from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Search from this date.'),
  'query?': type('string').describe('Lucene query.'),
  'to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Search to this date.'),
})

export type Search = typeof SearchSchema.infer

export const UptimeCheckSchema = type({
  'id?': type('string').describe('ID of the uptime check.'),
  'name?': type('string').describe('Name of the uptime check.'),
  'status?': type('string').describe('Current status of the uptime check.'),
  'url?': type('string').describe('Url of the uptime check.'),
})

export type UptimeCheck = typeof UptimeCheckSchema.infer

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

export const getV3DeploymentsHandler = defineHandler({
  response: { '~standard': type(DeploymentSchema).array()['~standard'] },
})

export const postV3DeploymentsHandler = defineHandler({
  json: { '~standard': CreateDeploymentSchema['~standard'] },
  response: { '~standard': CreateDeploymentResultSchema['~standard'] },
})

export const getV3DeploymentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const deleteV3DeploymentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV3HeartbeatsLogIdIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', logId: 'string' })['~standard'] },
  json: { '~standard': CreateHeartbeatSchema['~standard'] },
})

export const getV3LogsHandler = defineHandler({
  response: { '~standard': type(LogSchema).array()['~standard'] },
})

export const postV3LogsHandler = defineHandler({
  json: { '~standard': CreateLogSchema['~standard'] },
  response: { '~standard': CreateLogResultSchema['~standard'] },
})

export const getV3LogsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LogSchema['~standard'] },
})

export const getV3LogsIdDiagnoseHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const postV3LogsIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV3LogsIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV3MessagesLogIdHandler = defineHandler({
  param: { '~standard': type({ logId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pageIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'query?': 'string',
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'includeHeaders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MessagesResultSchema['~standard'] },
})

export const postV3MessagesLogIdHandler = defineHandler({
  param: { '~standard': type({ logId: 'string' })['~standard'] },
  json: { '~standard': CreateMessageSchema['~standard'] },
  response: { '~standard': CreateMessageResultSchema['~standard'] },
})

export const deleteV3MessagesLogIdHandler = defineHandler({
  param: { '~standard': type({ logId: 'string' })['~standard'] },
  json: { '~standard': SearchSchema['~standard'] },
})

export const postV3MessagesLogIdBulkHandler = defineHandler({
  param: { '~standard': type({ logId: 'string' })['~standard'] },
  json: { '~standard': type(CreateMessageSchema).array()['~standard'] },
  response: { '~standard': type(CreateBulkMessageResultSchema).array()['~standard'] },
})

export const postV3MessagesLogIdFixHandler = defineHandler({
  param: { '~standard': type({ logId: 'string' })['~standard'] },
  json: { '~standard': SearchSchema['~standard'] },
})

export const getV3MessagesLogIdIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', logId: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteV3MessagesLogIdIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', logId: 'string' })['~standard'] },
})

export const postV3MessagesLogIdIdFixHandler = defineHandler({
  param: { '~standard': type({ id: 'string', logId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'markAllAsFixed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postV3MessagesLogIdIdHideHandler = defineHandler({
  param: { '~standard': type({ id: 'string', logId: 'string' })['~standard'] },
})

export const postV3SourcemapsLogIdHandler = defineHandler({
  param: { '~standard': type({ logId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      MinifiedJavaScript: type('File').describe(
        'The minified JavaScript file. Only files with an extension of .js and content type of text/javascript will be accepted.',
      ),
      Path: type('string.url')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'An URL to the online minified JavaScript file. The URL can be absolute or relative but will always be converted to a relative path (no protocol, domain, and query parameters).\r\nelmah.io uses this path to lookup any lines in a JS stack trace that will need de-minification.',
        ),
      SourceMap: type('File').describe(
        'The source map file. Only files with an extension of .map and content type of application/json will be accepted.',
      ),
    })['~standard'],
  },
})

export const getV3UptimechecksHandler = defineHandler({
  response: { '~standard': type(UptimeCheckSchema).array()['~standard'] },
})
