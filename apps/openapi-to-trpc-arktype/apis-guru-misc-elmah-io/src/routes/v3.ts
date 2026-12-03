import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BreadcrumbSchema,
  CreateBulkMessageResultSchema,
  CreateDeploymentResultSchema,
  CreateDeploymentSchema,
  CreateLogResultSchema,
  CreateLogSchema,
  CreateMessageResultSchema,
  CreateMessageSchema,
  DeploymentSchema,
  ItemSchema,
  LogSchema,
  MessageSchema,
  MessagesResultSchema,
  UptimeCheckSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3Deployments: t.procedure.output(type(DeploymentSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3Deployments: t.procedure
    .input(CreateDeploymentSchema)
    .output(CreateDeploymentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DeploymentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3DeploymentsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3HeartbeatsLogIdId: t.procedure
    .input(
      type({
        id: 'string',
        logId: 'string',
        'application?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Optional string to identify which application logged this message. You can use this if you have multiple applications and services logging to the same log.\r\nIf not set, the application name "Heartbeats" will be set on all log messages generated from this heartbeat.',
          ),
        'reason?': type('string')
          .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
          .describe(
            'If result is "Degraded" or "Unhealthy" you can use this property to specify why.',
          ),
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
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Optional long for specifying how many milliseconds it took to execute the task resulting in this heartbeat. This can be used to get a better overview\r\nof how long a scheduled task or service is running or to figure out if the grace period should be increased.',
          ),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Optional string to identify which version of your application logged this message. If not specified, any errors, warnings, or information messages will get\r\nthe newest version number created through deployment tracking as with normal log messages.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Logs: t.procedure.output(type(LogSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3Logs: t.procedure
    .input(CreateLogSchema)
    .output(CreateLogResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LogsId: t.procedure
    .input(type({ id: 'string' }))
    .output(LogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LogsIdDiagnose: t.procedure
    .input(type({ id: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3LogsIdDisable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3LogsIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3MessagesLogId: t.procedure
    .input(
      type({
        logId: 'string',
        'pageIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'includeHeaders?': 'boolean',
      }),
    )
    .output(MessagesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3MessagesLogId: t.procedure
    .input(
      type({
        logId: 'string',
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
        'statusCode?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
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
      }),
    )
    .output(CreateMessageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3MessagesLogId: t.procedure
    .input(
      type({
        logId: 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Search from this date.'),
        'query?': type('string').describe('Lucene query.'),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Search to this date.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3MessagesLogIdBulk: t.procedure
    .input(type({ logId: 'string', body: type(CreateMessageSchema).array() }))
    .output(type(CreateBulkMessageResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3MessagesLogIdFix: t.procedure
    .input(
      type({
        logId: 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Search from this date.'),
        'query?': type('string').describe('Lucene query.'),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Search to this date.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3MessagesLogIdId: t.procedure
    .input(type({ id: 'string', logId: 'string' }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3MessagesLogIdId: t.procedure
    .input(type({ id: 'string', logId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3MessagesLogIdIdFix: t.procedure
    .input(type({ id: 'string', logId: 'string', 'markAllAsFixed?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3MessagesLogIdIdHide: t.procedure
    .input(type({ id: 'string', logId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourcemapsLogId: t.procedure.input(type({ logId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3Uptimechecks: t.procedure.output(type(UptimeCheckSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
