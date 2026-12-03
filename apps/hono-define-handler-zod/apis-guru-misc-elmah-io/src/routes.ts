import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BreadcrumbSchema = z
  .object({
    action: z
      .string()
      .meta({
        description:
          'An action representing the breadcrumb. You can set a custom action or use one of the built-in: click, submit, navigation, request, error.',
      })
      .exactOptional(),
    dateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time in UTC of the breadcrumb. If no date and time is provided, we will use the current date and time in UTC.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A message representing the breadcrumb. This should elaborate on the action.',
      })
      .exactOptional(),
    severity: z
      .string()
      .meta({
        description:
          'An enum value representing the severity of this breadcrumb. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A breadcrumb represent a step preceding a log message.' })

export type Breadcrumb = z.infer<typeof BreadcrumbSchema>

export const CreateBulkMessageResultSchema = z.object({
  location: z
    .url()
    .meta({ description: 'The location of the created message if StatusCode equals Created.' })
    .exactOptional(),
  statusCode: z
    .int32()
    .meta({
      description:
        'Status code of the individual messages as if it were being created through the non-bulk endpoint.\r\nIf a message was succesfully created, the status code will be 201 and location will contain an URL.\r\nIf a message was ignored, the status code will be 200 and the location will be empty.',
    })
    .exactOptional(),
})

export type CreateBulkMessageResult = z.infer<typeof CreateBulkMessageResultSchema>

export const CreateDeploymentSchema = z.object({
  created: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'When was this deployment created in UTC. Defaults to current time if not specified.',
    })
    .exactOptional(),
  description: z
    .string()
    .max(8192)
    .meta({
      description: 'Optional description of this deployment. Can be markdown or clear text.',
    })
    .exactOptional(),
  logId: z
    .string()
    .meta({
      description:
        'As default, deployments are attached all logs of the organization. If you want a deployment to\r\nattach to a single log only, set this to the ID of that log.',
    })
    .exactOptional(),
  userEmail: z
    .email()
    .max(320)
    .meta({
      description:
        'The email of the person responsible for creating this deployment. This can be the email taken from\r\nyour deployment server (like Azure DevOps or Octopus).',
    })
    .exactOptional(),
  userName: z
    .string()
    .max(256)
    .meta({
      description:
        'The name of the person responsible for creating this deployment. This can be the name taken from\r\nyour deployment server (like Azure DevOps or Octopus).',
    })
    .exactOptional(),
  version: z
    .string()
    .max(256)
    .meta({
      description:
        'The version number of this deployment. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    }),
})

export type CreateDeployment = z.infer<typeof CreateDeploymentSchema>

export const CreateDeploymentResultSchema = z.object({
  location: z
    .url()
    .meta({ description: 'The location of the created deployment.' })
    .exactOptional(),
})

export type CreateDeploymentResult = z.infer<typeof CreateDeploymentResultSchema>

export const CreateHeartbeatSchema = z.object({
  application: z
    .string()
    .max(256)
    .meta({
      description:
        'Optional string to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log.\r\nIf not set, the application name "Heartbeats" will be set on all log messages generated from this heartbeat.',
    })
    .exactOptional(),
  reason: z
    .string()
    .max(8192)
    .meta({
      description:
        'If result is "Degraded" or "Unhealthy" you can use this property to specify why.',
    })
    .exactOptional(),
  result: z
    .string()
    .max(9)
    .meta({
      description:
        'The result of this heartbeat. Can be "Healthy, "Degraded", or "Unhealthy". Defaults to "Healthy"',
    })
    .exactOptional(),
  took: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Optional long for specifying how many milliseconds it took to execute the task resulting in this heartbeat. This can be used to get a better overview\r\nof how long a scheduled task or service is running or to figure out if the grace period should be increased.',
    })
    .exactOptional(),
  version: z
    .string()
    .max(256)
    .meta({
      description:
        'Optional string to identify which version of your application logged this message. If not specified, any errors, warnings, or information messages will get\r\nthe newest version number created through deployment tracking as with normal log messages.',
    })
    .exactOptional(),
})

export type CreateHeartbeat = z.infer<typeof CreateHeartbeatSchema>

export const CreateLogSchema = z.object({
  name: z.string().max(256).meta({ description: 'Name of the new log.' }),
})

export type CreateLog = z.infer<typeof CreateLogSchema>

export const CreateLogResultSchema = z.object({
  location: z.url().meta({ description: 'The location of the created log.' }).exactOptional(),
})

export type CreateLogResult = z.infer<typeof CreateLogResultSchema>

export const ItemSchema = z
  .object({
    key: z.string().meta({ description: 'The key of the item.' }).exactOptional(),
    value: z.string().meta({ description: 'The value of the item.' }).exactOptional(),
  })
  .meta({ description: 'Represents a key value pair.' })

export type Item = z.infer<typeof ItemSchema>

export const CreateMessageSchema = z.object({
  application: z
    .string()
    .meta({
      description:
        'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
    })
    .exactOptional(),
  breadcrumbs: z
    .array(BreadcrumbSchema)
    .meta({ description: 'A list of breadcrumbs preceding this log message.' })
    .exactOptional(),
  category: z
    .string()
    .meta({
      description:
        'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.\r\nWhen logging through a logging framework, this field will be provided by the framework and not something that needs to be set manually.',
    })
    .exactOptional(),
  code: z
    .string()
    .meta({
      description:
        "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
    })
    .exactOptional(),
  cookies: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
    })
    .exactOptional(),
  correlationId: z
    .string()
    .meta({
      description:
        'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
    })
    .exactOptional(),
  data: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
    })
    .exactOptional(),
  dateTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
    })
    .exactOptional(),
  detail: z
    .string()
    .meta({
      description:
        "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
    })
    .exactOptional(),
  form: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
    })
    .exactOptional(),
  hostname: z
    .string()
    .meta({ description: 'The hostname of the server logging the message.' })
    .exactOptional(),
  method: z
    .string()
    .meta({
      description:
        "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
    })
    .exactOptional(),
  queryString: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
    })
    .exactOptional(),
  serverVariables: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
    })
    .exactOptional(),
  severity: z
    .string()
    .meta({
      description:
        'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
    })
    .exactOptional(),
  source: z
    .string()
    .meta({
      description: 'The source of the code logging the message. This could be the assembly name.',
    })
    .exactOptional(),
  statusCode: z
    .int32()
    .meta({
      description:
        'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The textual title or headline of the message to log.' })
    .exactOptional(),
  titleTemplate: z
    .string()
    .meta({
      description:
        'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
    })
    .exactOptional(),
  user: z
    .string()
    .meta({
      description:
        'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
    })
    .exactOptional(),
  version: z
    .string()
    .meta({
      description:
        'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    })
    .exactOptional(),
})

export type CreateMessage = z.infer<typeof CreateMessageSchema>

export const CreateMessageResultSchema = z.object({
  location: z.url().meta({ description: 'The location of the created message.' }).exactOptional(),
})

export type CreateMessageResult = z.infer<typeof CreateMessageResultSchema>

export const DeploymentSchema = z.object({
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When was this deployment created.' })
    .exactOptional(),
  createdBy: z
    .string()
    .meta({
      description:
        'The elmah.io id of the user creating this deployment. Since deployments are created on a subscription,\r\nthe CreatedBy will contain the id of the user with the subscription.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Sescription of this deployment in markdown or clear text.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of this deployment.' }).exactOptional(),
  logId: z
    .string()
    .meta({
      description:
        'If the deployment is attached a single log, this property is set to the ID of that log.\r\nIf null, the deployment is attached all logs on the organization.',
    })
    .exactOptional(),
  userEmail: z
    .string()
    .meta({ description: 'The email of the person responsible for creating this deployment.' })
    .exactOptional(),
  userName: z
    .string()
    .meta({ description: 'The name of the person responsible for creating this deployment.' })
    .exactOptional(),
  version: z
    .string()
    .meta({
      description:
        'The version number of this deployment. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    })
    .exactOptional(),
})

export type Deployment = z.infer<typeof DeploymentSchema>

export const LogSchema = z.object({
  color: z
    .string()
    .meta({
      description:
        'Color of the log. The color will always be one of the following (green being the default):\r\ngreen, lightgreen, lime, yellow, orange, deeporange, red, pink, purple, deeppurple, blue, lightblue',
    })
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({
      description:
        'Returns true if the log is currently disabled. A log can be disabled either through the API\r\nor in the elmah.io UI.',
    })
    .exactOptional(),
  environmentName: z
    .string()
    .meta({
      description:
        'Environment name this log is in or "Other" if not in an environment.\r\n"Other" is chosen over null to mimic the experience in the elmah.io UI.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'ID of the log.' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the log.' }).exactOptional(),
})

export type Log = z.infer<typeof LogSchema>

export const MessageSchema = z.object({
  application: z
    .string()
    .meta({
      description:
        'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
    })
    .exactOptional(),
  breadcrumbs: z
    .array(BreadcrumbSchema)
    .meta({ description: 'A list of breadcrumbs preceding this log message.' })
    .exactOptional(),
  category: z
    .string()
    .meta({
      description:
        'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.',
    })
    .exactOptional(),
  code: z
    .string()
    .meta({
      description:
        "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
    })
    .exactOptional(),
  cookies: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
    })
    .exactOptional(),
  correlationId: z
    .string()
    .meta({
      description:
        'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
    })
    .exactOptional(),
  data: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
    })
    .exactOptional(),
  dateTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
    })
    .exactOptional(),
  detail: z
    .string()
    .meta({
      description:
        "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
    })
    .exactOptional(),
  form: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
    })
    .exactOptional(),
  hostname: z
    .string()
    .meta({ description: 'The hostname of the server logging the message.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of this message.' }).exactOptional(),
  method: z
    .string()
    .meta({
      description:
        "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
    })
    .exactOptional(),
  queryString: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
    })
    .exactOptional(),
  serverVariables: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
    })
    .exactOptional(),
  severity: z
    .string()
    .meta({
      description:
        'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
    })
    .exactOptional(),
  source: z
    .string()
    .meta({
      description: 'The source of the code logging the message. This could be the assembly name.',
    })
    .exactOptional(),
  statusCode: z
    .int32()
    .meta({
      description:
        'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The textual title or headline of the message to log.' })
    .exactOptional(),
  titleTemplate: z
    .string()
    .meta({
      description:
        'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
    })
    .exactOptional(),
  user: z
    .string()
    .meta({
      description:
        'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
    })
    .exactOptional(),
  version: z
    .string()
    .meta({
      description:
        'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    })
    .exactOptional(),
})

export type Message = z.infer<typeof MessageSchema>

export const MessageOverviewSchema = z.object({
  application: z
    .string()
    .meta({
      description:
        'Used to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log',
    })
    .exactOptional(),
  breadcrumbs: z
    .array(BreadcrumbSchema)
    .meta({ description: 'A list of breadcrumbs preceding this log message.' })
    .exactOptional(),
  category: z
    .string()
    .meta({
      description:
        'The log message category. Category can be a string of choice but typically contain a logging category set by a logging framework like NLog or Serilog.',
    })
    .exactOptional(),
  code: z
    .string()
    .meta({
      description:
        "Code can be used to include source code related to the log message. The code will typically span from a few lines before the line causing the log message\r\nto a few lines after. For now, all lines above 21 will be removed. This makes room for showing 10 lines before the logging line, the logging line, and\r\n10 lines after the logging line. Don't include a very large string in this property since that will quickly make the entire messages exceed the max limit\r\nof 256 kb.",
    })
    .exactOptional(),
  cookies: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of cookies. This property only makes sense for logging messages related to web requests.',
    })
    .exactOptional(),
  correlationId: z
    .string()
    .meta({
      description:
        'CorrelationId can be used to group similar log messages together into a single discoverable batch. A correlation ID could be a session ID from ASP.NET Core,\r\na unique string spanning multiple microsservices handling the same request, or similar.',
    })
    .exactOptional(),
  data: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of user-defined fields and their values. When logging an exception, the Data dictionary of\r\nthe exception is copied to this property. You can add additional key/value pairs, by modifying the Data\r\ndictionary on the exception or by supplying additional key/values to this API.',
    })
    .exactOptional(),
  dateTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "The date and time in UTC of the message. If you don't provide us with a value in dateTime, we will set the current date and time in UTC.",
    })
    .exactOptional(),
  detail: z
    .string()
    .meta({
      description:
        "A longer description of the message. For errors this could be a stacktrace, but it's really up to you what to log in there.",
    })
    .exactOptional(),
  form: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of form fields and their values. This property makes sense if logging message related to users inputting data in a form.',
    })
    .exactOptional(),
  hostname: z
    .string()
    .meta({ description: 'The hostname of the server logging the message.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of this message.' }).exactOptional(),
  method: z
    .string()
    .meta({
      description:
        "If message relates to a HTTP request, you may send the HTTP method of that request. If you don't provide us with a method, we will try to find a key named REQUEST_METHOD in serverVariables.",
    })
    .exactOptional(),
  queryString: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of query string parameters. This property makes sense if logging message related to a HTTP request.',
    })
    .exactOptional(),
  serverVariables: z
    .array(ItemSchema)
    .meta({
      description:
        'A key/value pair of server values. Server variables are typically related to handling requests in a webserver but could be used for other types of information as well.',
    })
    .exactOptional(),
  severity: z
    .string()
    .meta({
      description:
        'An enum value representing the severity of this message. The following values are allowed: Verbose, Debug, Information, Warning, Error, Fatal',
    })
    .exactOptional(),
  source: z
    .string()
    .meta({
      description: 'The source of the code logging the message. This could be the assembly name.',
    })
    .exactOptional(),
  statusCode: z
    .int32()
    .meta({
      description:
        'If the message logged relates to a HTTP status code, you can put the code in this property. This would probably only be relevant for errors,\r\nbut could be used for logging successful status codes as well.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The textual title or headline of the message to log.' })
    .exactOptional(),
  titleTemplate: z
    .string()
    .meta({
      description:
        'The title template of the message to log. This property can be used from logging frameworks that supports\r\nstructured logging like: "{user} says {quote}". In the example, titleTemplate will be this string and title\r\nwill be "Gilfoyle says It\'s not magic. It\'s talent and sweat".',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of message. If logging an error, the type of the exception would go into type but you can put anything in there, that makes sense for your domain.',
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        "If message relates to a HTTP request, you may send the URL of that request. If you don't provide us with an URL, we will try to find a key named URL in serverVariables.",
    })
    .exactOptional(),
  user: z
    .string()
    .meta({
      description:
        'An identification of the user triggering this message. You can put the users email address or your user key into this property.',
    })
    .exactOptional(),
  version: z
    .string()
    .meta({
      description:
        'Versions can be used to distinguish messages from different versions of your software. The value of version can be a SemVer compliant string or any other\r\nsyntax that you are using as your version numbering scheme.',
    })
    .exactOptional(),
})

export type MessageOverview = z.infer<typeof MessageOverviewSchema>

export const MessagesResultSchema = z.object({
  messages: z.array(MessageOverviewSchema).meta({ description: 'Log messages.' }).exactOptional(),
  total: z.int32().meta({ description: 'The total number of log messages found.' }).exactOptional(),
})

export type MessagesResult = z.infer<typeof MessagesResultSchema>

export const SearchSchema = z.object({
  from: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Search from this date.' })
    .exactOptional(),
  query: z.string().meta({ description: 'Lucene query.' }).exactOptional(),
  to: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Search to this date.' })
    .exactOptional(),
})

export type Search = z.infer<typeof SearchSchema>

export const UptimeCheckSchema = z.object({
  id: z.string().meta({ description: 'ID of the uptime check.' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the uptime check.' }).exactOptional(),
  status: z.string().meta({ description: 'Current status of the uptime check.' }).exactOptional(),
  url: z.string().meta({ description: 'Url of the uptime check.' }).exactOptional(),
})

export type UptimeCheck = z.infer<typeof UptimeCheckSchema>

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

export const getV3DeploymentsHandler = defineHandler({ response: z.array(DeploymentSchema) })

export const postV3DeploymentsHandler = defineHandler({
  json: CreateDeploymentSchema,
  response: CreateDeploymentResultSchema,
})

export const getV3DeploymentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeploymentSchema,
})

export const deleteV3DeploymentsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postV3HeartbeatsLogIdIdHandler = defineHandler({
  param: z.object({ id: z.string(), logId: z.string() }),
  json: CreateHeartbeatSchema,
})

export const getV3LogsHandler = defineHandler({ response: z.array(LogSchema) })

export const postV3LogsHandler = defineHandler({
  json: CreateLogSchema,
  response: CreateLogResultSchema,
})

export const getV3LogsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LogSchema,
})

export const getV3LogsIdDiagnoseHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(z.string()),
})

export const postV3LogsIdDisableHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postV3LogsIdEnableHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV3MessagesLogIdHandler = defineHandler({
  param: z.object({ logId: z.string() }),
  query: z.object({
    pageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(15)
      .exactOptional(),
    query: z.string().exactOptional(),
    from: z.iso.datetime({ offset: true }).exactOptional(),
    to: z.iso.datetime({ offset: true }).exactOptional(),
    includeHeaders: z.stringbool().default(false).exactOptional(),
  }),
  response: MessagesResultSchema,
})

export const postV3MessagesLogIdHandler = defineHandler({
  param: z.object({ logId: z.string() }),
  json: CreateMessageSchema,
  response: CreateMessageResultSchema,
})

export const deleteV3MessagesLogIdHandler = defineHandler({
  param: z.object({ logId: z.string() }),
  json: SearchSchema,
})

export const postV3MessagesLogIdBulkHandler = defineHandler({
  param: z.object({ logId: z.string() }),
  json: z.array(CreateMessageSchema),
  response: z.array(CreateBulkMessageResultSchema),
})

export const postV3MessagesLogIdFixHandler = defineHandler({
  param: z.object({ logId: z.string() }),
  json: SearchSchema,
})

export const getV3MessagesLogIdIdHandler = defineHandler({
  param: z.object({ id: z.string(), logId: z.string() }),
  response: MessageSchema,
})

export const deleteV3MessagesLogIdIdHandler = defineHandler({
  param: z.object({ id: z.string(), logId: z.string() }),
})

export const postV3MessagesLogIdIdFixHandler = defineHandler({
  param: z.object({ id: z.string(), logId: z.string() }),
  query: z.object({ markAllAsFixed: z.stringbool().default(false).exactOptional() }),
})

export const postV3MessagesLogIdIdHideHandler = defineHandler({
  param: z.object({ id: z.string(), logId: z.string() }),
})

export const postV3SourcemapsLogIdHandler = defineHandler({
  param: z.object({ logId: z.string() }),
  form: z.object({
    MinifiedJavaScript: z
      .file()
      .meta({
        description:
          'The minified JavaScript file. Only files with an extension of .js and content type of text/javascript will be accepted.',
      }),
    Path: z
      .url()
      .max(2048)
      .meta({
        description:
          'An URL to the online minified JavaScript file. The URL can be absolute or relative but will always be converted to a relative path (no protocol, domain, and query parameters).\r\nelmah.io uses this path to lookup any lines in a JS stack trace that will need de-minification.',
      }),
    SourceMap: z
      .file()
      .meta({
        description:
          'The source map file. Only files with an extension of .map and content type of application/json will be accepted.',
      }),
  }),
})

export const getV3UptimechecksHandler = defineHandler({ response: z.array(UptimeCheckSchema) })
