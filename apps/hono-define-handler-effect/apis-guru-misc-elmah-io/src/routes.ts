import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BreadcrumbSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An action representing the breadcrumb. You can set a custom action or use one of the built-in: click, submit, navigation, request, error.',
    }),
  ),
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time in UTC of the breadcrumb. If no date and time is provided, we will use the current date and time in UTC.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message representing the breadcrumb. This should elaborate on the action.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An enum value representing the severity of this breadcrumb. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal.',
    }),
  ),
}).annotate({ description: 'A breadcrumb represent a step preceding a log message.' })

export type Breadcrumb = Schema.Schema.Type<typeof BreadcrumbSchema>

export const CreateBulkMessageResultSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The location of the created message if StatusCode equals Created.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Status code of the individual messages as if it were being created through the non-bulk endpoint.\r\nIf a message was succesfully created, the status code will be 201 and location will contain an URL.\r\nIf a message was ignored, the status code will be 200 and the location will be empty.',
    }),
  ),
})

export type CreateBulkMessageResult = Schema.Schema.Type<typeof CreateBulkMessageResultSchema>

export const CreateDeploymentSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When was this deployment created in UTC. Defaults to current time if not specified.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 8192, {
        expected: 'a string of at most 8192 characters',
      }),
    ).annotate({
      description: 'Optional description of this deployment. Can be markdown or clear text.',
    }),
  ),
  logId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'As default, deployments are attached all logs of the organization. If you want a deployment to\r\nattach to a single log only, set this to the ID of that log.',
    }),
  ),
  userEmail: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 320, {
        expected: 'a string of at most 320 characters',
      }),
    ).annotate({
      description:
        'The email of the person responsible for creating this deployment. This can be the email taken from\r\nyour deployment server (like Azure DevOps or Octopus).',
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'The name of the person responsible for creating this deployment. This can be the name taken from\r\nyour deployment server (like Azure DevOps or Octopus).',
    }),
  ),
  version: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'The version number of this deployment. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
  }),
})

export type CreateDeployment = Schema.Schema.Type<typeof CreateDeploymentSchema>

export const CreateDeploymentResultSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The location of the created deployment.',
    }),
  ),
})

export type CreateDeploymentResult = Schema.Schema.Type<typeof CreateDeploymentResultSchema>

export const CreateHeartbeatSchema = Schema.Struct({
  application: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Optional string to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log.\r\nIf not set, the application name "Heartbeats" will be set on all log messages generated from this heartbeat.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 8192, {
        expected: 'a string of at most 8192 characters',
      }),
    ).annotate({
      description:
        'If result is "Degraded" or "Unhealthy" you can use this property to specify why.',
    }),
  ),
  result: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 9, {
        expected: 'a string of at most 9 characters',
      }),
    ).annotate({
      description:
        'The result of this heartbeat. Can be "Healthy, "Degraded", or "Unhealthy". Defaults to "Healthy"',
    }),
  ),
  took: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Optional long for specifying how many milliseconds it took to execute the task resulting in this heartbeat. This can be used to get a better overview\r\nof how long a scheduled task or service is running or to figure out if the grace period should be increased.',
      }),
  ),
  version: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Optional string to identify which version of your application logged this message. If not specified, any errors, warnings, or information messages will get\r\nthe newest version number created through deployment tracking as with normal log messages.',
    }),
  ),
})

export type CreateHeartbeat = Schema.Schema.Type<typeof CreateHeartbeatSchema>

export const CreateLogSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ description: 'Name of the new log.' }),
})

export type CreateLog = Schema.Schema.Type<typeof CreateLogSchema>

export const CreateLogResultSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The location of the created log.',
    }),
  ),
})

export type CreateLogResult = Schema.Schema.Type<typeof CreateLogResultSchema>

export const ItemSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'The key of the item.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the item.' })),
}).annotate({ description: 'Represents a key value pair.' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const CreateMessageSchema = Schema.Struct({
  application: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
    }),
  ),
  breadcrumbs: Schema.optionalKey(
    Schema.Array(BreadcrumbSchema).annotate({
      description: 'A list of breadcrumbs preceding this log message.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.\r\nWhen logging through a logging framework, this field will be provided by the framework and not something that needs to be set manually.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
    }),
  ),
  cookies: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
    }),
  ),
  correlationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
    }),
  ),
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
    }),
  ),
  form: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
    }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hostname of the server logging the message.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
    }),
  ),
  queryString: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
    }),
  ),
  serverVariables: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source of the code logging the message. This could be the assembly name.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The textual title or headline of the message to log.' }),
  ),
  titleTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    }),
  ),
})

export type CreateMessage = Schema.Schema.Type<typeof CreateMessageSchema>

export const CreateMessageResultSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The location of the created message.',
    }),
  ),
})

export type CreateMessageResult = Schema.Schema.Type<typeof CreateMessageResultSchema>

export const DeploymentSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When was this deployment created.' }),
  ),
  createdBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The elmah.io id of the user creating this deployment. Since deployments are created on a subscription,\r\nthe CreatedBy will contain the id of the user with the subscription.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sescription of this deployment in markdown or clear text.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of this deployment.' })),
  logId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the deployment is attached a single log, this property is set to the ID of that log.\r\nIf null, the deployment is attached all logs on the organization.',
    }),
  ),
  userEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the person responsible for creating this deployment.',
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the person responsible for creating this deployment.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version number of this deployment. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    }),
  ),
})

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const LogSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Color of the log. The color will always be one of the following (green being the default):\r\ngreen, lightgreen, lime, yellow, orange, deeporange, red, pink, purple, deeppurple, blue, lightblue',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns true if the log is currently disabled. A log can be disabled either through the API\r\nor in the elmah.io UI.',
    }),
  ),
  environmentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Environment name this log is in or "Other" if not in an environment.\r\n"Other" is chosen over null to mimic the experience in the elmah.io UI.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the log.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the log.' })),
})

export type Log = Schema.Schema.Type<typeof LogSchema>

export const MessageSchema = Schema.Struct({
  application: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
    }),
  ),
  breadcrumbs: Schema.optionalKey(
    Schema.Array(BreadcrumbSchema).annotate({
      description: 'A list of breadcrumbs preceding this log message.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
    }),
  ),
  cookies: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
    }),
  ),
  correlationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
    }),
  ),
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
    }),
  ),
  form: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
    }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hostname of the server logging the message.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of this message.' })),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
    }),
  ),
  queryString: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
    }),
  ),
  serverVariables: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source of the code logging the message. This could be the assembly name.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The textual title or headline of the message to log.' }),
  ),
  titleTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    }),
  ),
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const MessageOverviewSchema = Schema.Struct({
  application: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
    }),
  ),
  breadcrumbs: Schema.optionalKey(
    Schema.Array(BreadcrumbSchema).annotate({
      description: 'A list of breadcrumbs preceding this log message.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
    }),
  ),
  cookies: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
    }),
  ),
  correlationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
    }),
  ),
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
    }),
  ),
  form: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
    }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hostname of the server logging the message.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of this message.' })),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
    }),
  ),
  queryString: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
    }),
  ),
  serverVariables: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source of the code logging the message. This could be the assembly name.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The textual title or headline of the message to log.' }),
  ),
  titleTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    }),
  ),
})

export type MessageOverview = Schema.Schema.Type<typeof MessageOverviewSchema>

export const MessagesResultSchema = Schema.Struct({
  messages: Schema.optionalKey(
    Schema.Array(MessageOverviewSchema).annotate({ description: 'Log messages.' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of log messages found.',
    }),
  ),
})

export type MessagesResult = Schema.Schema.Type<typeof MessagesResultSchema>

export const SearchSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Search from this date.' }),
  ),
  query: Schema.optionalKey(Schema.String.annotate({ description: 'Lucene query.' })),
  to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Search to this date.' }),
  ),
})

export type Search = Schema.Schema.Type<typeof SearchSchema>

export const UptimeCheckSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the uptime check.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the uptime check.' })),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Current status of the uptime check.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Url of the uptime check.' })),
})

export type UptimeCheck = Schema.Schema.Type<typeof UptimeCheckSchema>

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
  response: Schema.toStandardSchemaV1(Schema.Array(DeploymentSchema)),
})

export const postV3DeploymentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDeploymentSchema),
  response: Schema.toStandardSchemaV1(CreateDeploymentResultSchema),
})

export const getV3DeploymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const deleteV3DeploymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postV3HeartbeatsLogIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, logId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateHeartbeatSchema),
})

export const getV3LogsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LogSchema)),
})

export const postV3LogsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateLogSchema),
  response: Schema.toStandardSchemaV1(CreateLogResultSchema),
})

export const getV3LogsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LogSchema),
})

export const getV3LogsIdDiagnoseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postV3LogsIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postV3LogsIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV3MessagesLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
      query: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      includeHeaders: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessagesResultSchema),
})

export const postV3MessagesLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateMessageSchema),
  response: Schema.toStandardSchemaV1(CreateMessageResultSchema),
})

export const deleteV3MessagesLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String })),
  json: Schema.toStandardSchemaV1(SearchSchema),
})

export const postV3MessagesLogIdBulkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Array(CreateMessageSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(CreateBulkMessageResultSchema)),
})

export const postV3MessagesLogIdFixHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String })),
  json: Schema.toStandardSchemaV1(SearchSchema),
})

export const getV3MessagesLogIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, logId: Schema.String })),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const deleteV3MessagesLogIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, logId: Schema.String })),
})

export const postV3MessagesLogIdIdFixHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, logId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      markAllAsFixed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postV3MessagesLogIdIdHideHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, logId: Schema.String })),
})

export const postV3SourcemapsLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      MinifiedJavaScript: Schema.instanceOf(File).annotate({
        description:
          'The minified JavaScript file. Only files with an extension of .js and content type of text/javascript will be accepted.',
      }),
      Path: Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ).annotate({
        description:
          'An URL to the online minified JavaScript file. The URL can be absolute or relative but will always be converted to a relative path (no protocol, domain, and query parameters).\r\nelmah.io uses this path to lookup any lines in a JS stack trace that will need de-minification.',
      }),
      SourceMap: Schema.instanceOf(File).annotate({
        description:
          'The source map file. Only files with an extension of .map and content type of application/json will be accepted.',
      }),
    }),
  ),
})

export const getV3UptimechecksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UptimeCheckSchema)),
})
