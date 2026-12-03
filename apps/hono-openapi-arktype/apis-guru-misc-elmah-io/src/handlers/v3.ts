import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateBulkMessageResultSchema,
  CreateDeploymentSchema,
  CreateDeploymentResultSchema,
  CreateHeartbeatSchema,
  CreateLogSchema,
  CreateLogResultSchema,
  CreateMessageSchema,
  CreateMessageResultSchema,
  DeploymentSchema,
  LogSchema,
  MessageSchema,
  MessagesResultSchema,
  SearchSchema,
  UptimeCheckSchema,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/deployments',
    describeRoute({
      description: 'Required permission: `deployments_read`',
      operationId: 'Deployments_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(DeploymentSchema).array()) },
            'text/json': { schema: resolver(type(DeploymentSchema).array()) },
            'text/plain': { schema: resolver(type(DeploymentSchema).array()) },
          },
          description: 'Request for deployments successful.',
        },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': {
          description:
            'Tried to call the deployment API without deployment tracking enabled or trial expired.',
        },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Fetch a list of deployments.',
      tags: ['Deployments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/deployments',
    describeRoute({
      description: 'Required permission: `deployments_write`',
      operationId: 'Deployments_Create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(CreateDeploymentResultSchema) },
            'text/json': { schema: resolver(CreateDeploymentResultSchema) },
            'text/plain': { schema: resolver(CreateDeploymentResultSchema) },
          },
          description: 'Deployment was created.',
        },
        '400': { description: 'Model not valid.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': {
          description:
            'Tried to call the deployment API without deployment tracking enabled or trial expired.',
        },
        '404': { description: 'Specified log not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Create a new deployment.',
      tags: ['Deployments'],
    }),
    validator('json', CreateDeploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/deployments/:id',
    describeRoute({
      description: 'Required permission: `deployments_read`',
      operationId: 'Deployments_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeploymentSchema) },
            'text/json': { schema: resolver(DeploymentSchema) },
            'text/plain': { schema: resolver(DeploymentSchema) },
          },
          description: 'Request for deployment successful.',
        },
        '400': { description: 'Id not specified.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Deployment with specified id not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Fetch a deployment by its ID.',
      tags: ['Deployments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/deployments/:id',
    describeRoute({
      description:
        "This endpoint doesn't clear the version number of messages already annotated with this deployment version.<br/><br/>Required permission: `deployments_delete`",
      operationId: 'Deployments_Delete',
      responses: {
        '204': { description: 'Deployment was deleted.' },
        '400': { description: 'Id not specified.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': {
          description:
            'Tried to call the deployment API without deployment tracking enabled or trial expired.',
        },
        '404': { description: 'Deployment with specified id not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Delete a deployment by its ID.',
      tags: ['Deployments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/heartbeats/:logId/:id',
    describeRoute({
      description: 'Required permission: `heartbeats_write`',
      operationId: 'Heartbeats_Create',
      responses: {
        '200': { description: 'Heartbeat was created.' },
        '400': { description: 'Model not valid.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': {
          description:
            'Tried to call the heartbeats API without heartbeats enabled or trial expired.',
        },
        '404': { description: 'The specified log or heartbeat was not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Create a new heartbeat.',
      tags: ['Heartbeats'],
    }),
    validator('param', type({ id: 'string', logId: 'string' })),
    validator('json', CreateHeartbeatSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs',
    describeRoute({
      description: 'Required permission: `logs_read`',
      operationId: 'Logs_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(LogSchema).array()) },
            'text/json': { schema: resolver(type(LogSchema).array()) },
            'text/plain': { schema: resolver(type(LogSchema).array()) },
          },
          description: 'Request for logs successful.',
        },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Fetch a list of logs.',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/logs',
    describeRoute({
      description: 'Required permission: `logs_write`',
      operationId: 'Logs_Create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(CreateLogResultSchema) },
            'text/json': { schema: resolver(CreateLogResultSchema) },
            'text/plain': { schema: resolver(CreateLogResultSchema) },
          },
          description: 'Log where successfully created.',
        },
        '400': { description: 'Something wrong with the parameters.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Create a new log.',
      tags: ['Logs'],
    }),
    validator('json', CreateLogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:id',
    describeRoute({
      description: 'Required permission: `logs_read`',
      operationId: 'Logs_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LogSchema) },
            'text/json': { schema: resolver(LogSchema) },
            'text/plain': { schema: resolver(LogSchema) },
          },
          description: 'Request for log successful.',
        },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Log not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Fetch a log by its ID.',
      tags: ['Logs'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:id/_diagnose',
    describeRoute({
      description: 'Required permission: `messages_write`',
      operationId: 'Logs_Diagnose',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/plain': { schema: resolver(type('string[]')) },
          },
          description: 'Log was diagnosed.',
        },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Log not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Help diagnose logging problems.',
      tags: ['Logs'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/logs/:id/_disable',
    describeRoute({
      description: 'Required permission: `logs_write`',
      operationId: 'Logs_Disable',
      responses: {
        '200': { description: 'Log was disabled.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Log not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Disable a log by its ID.',
      tags: ['Logs'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/logs/:id/_enable',
    describeRoute({
      description: 'Required permission: `logs_write`',
      operationId: 'Logs_Enable',
      responses: {
        '200': { description: 'Log was enabled.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Log not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Enable a log by its ID.',
      tags: ['Logs'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/messages/:logId',
    describeRoute({
      description: 'Required permission: `messages_read`',
      operationId: 'Messages_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MessagesResultSchema) },
            'text/json': { schema: resolver(MessagesResultSchema) },
            'text/plain': { schema: resolver(MessagesResultSchema) },
          },
          description: 'Log found and may contain messages.',
        },
        '400': { description: 'Something wrong with the query parameters.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Fetch messages from a log.',
      tags: ['Messages'],
    }),
    validator('param', type({ logId: 'string' })),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId',
    describeRoute({
      description: 'Required permission: `messages_write`',
      operationId: 'Messages_Create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CreateMessageResultSchema) },
            'text/json': { schema: resolver(CreateMessageResultSchema) },
            'text/plain': { schema: resolver(CreateMessageResultSchema) },
          },
          description: 'Message was not created.',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(CreateMessageResultSchema) },
            'text/json': { schema: resolver(CreateMessageResultSchema) },
            'text/plain': { schema: resolver(CreateMessageResultSchema) },
          },
          description: 'Message was successfully created.',
        },
        '400': { description: 'Something wrong with the query parameters.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Log not found.' },
        '413': {
          description:
            'Message too large. Messages must not exceed 256 kb. As additional information, some fields are trimmed down when processed on the backend.',
        },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Create a new message.',
      tags: ['Messages'],
    }),
    validator('param', type({ logId: 'string' })),
    validator('json', CreateMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/messages/:logId',
    describeRoute({
      description: 'Required permission: `messages_delete`',
      operationId: 'Messages_DeleteAll',
      responses: {
        '200': { description: 'Messages where deleted.' },
        '400': { description: 'Something wrong with the query parameters.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Log not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Deletes a list of messages by logid and query.',
      tags: ['Messages'],
    }),
    validator('param', type({ logId: 'string' })),
    validator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/_bulk',
    describeRoute({
      description: 'Required permission: `messages_write`',
      operationId: 'Messages_CreateBulk',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(CreateBulkMessageResultSchema).array()) },
            'text/json': { schema: resolver(type(CreateBulkMessageResultSchema).array()) },
            'text/plain': { schema: resolver(type(CreateBulkMessageResultSchema).array()) },
          },
          description:
            'Zero or more messages where successfully created. Check the response body for details.',
        },
        '400': { description: 'Something wrong with the query parameters.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Log not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Create one or more new messages.',
      tags: ['Messages'],
    }),
    validator('param', type({ logId: 'string' })),
    validator('json', type(CreateMessageSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/_fix',
    describeRoute({
      description: 'Required permission: `messages_write`',
      operationId: 'Messages_FixAll',
      responses: {
        '200': { description: 'Messages where marked as fixed.' },
        '400': { description: 'Something wrong with the query parameters.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Log not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Mark a list of messages as fixed by logid and query.',
      tags: ['Messages'],
    }),
    validator('param', type({ logId: 'string' })),
    validator('json', SearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/messages/:logId/:id',
    describeRoute({
      description: 'Required permission: `messages_read`',
      operationId: 'Messages_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MessageSchema) },
            'text/json': { schema: resolver(MessageSchema) },
            'text/plain': { schema: resolver(MessageSchema) },
          },
          description: 'Message found.',
        },
        '400': { description: 'Something wrong with the query parameters.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Message not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Fetch a message by its ID.',
      tags: ['Messages'],
    }),
    validator('param', type({ id: 'string', logId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/messages/:logId/:id',
    describeRoute({
      description: 'Required permission: `messages_delete`',
      operationId: 'Messages_Delete',
      responses: {
        '200': { description: 'Message where deleted.' },
        '400': { description: 'Something wrong with the query parameters.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Log or message not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Delete a message by its ID.',
      tags: ['Messages'],
    }),
    validator('param', type({ id: 'string', logId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/:id/_fix',
    describeRoute({
      description: 'Required permission: `messages_write`',
      operationId: 'Messages_Fix',
      responses: {
        '200': { description: 'Message was fixed.' },
        '400': { description: 'Something wrong with the query parameters.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Message not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Fix a message by its ID.',
      tags: ['Messages'],
    }),
    validator('param', type({ id: 'string', logId: 'string' })),
    validator(
      'query',
      type({
        'markAllAsFixed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/messages/:logId/:id/_hide',
    describeRoute({
      description: 'Required permission: `messages_write`',
      operationId: 'Messages_Hide',
      responses: {
        '200': { description: 'Message was hidden.' },
        '400': { description: 'Something wrong with the query parameters.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Message not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary: 'Hide a message by its ID.',
      tags: ['Messages'],
    }),
    validator('param', type({ id: 'string', logId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourcemaps/:logId',
    describeRoute({
      description: 'Required permission: `sourcemaps_write`',
      operationId: 'SourceMaps_CreateOrUpdate',
      responses: {
        '200': { description: 'Source map was successfully created.' },
        '400': { description: 'Something wrong with the query parameters or form.' },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the logs API but the trial expired.' },
        '404': { description: 'Log not found.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary:
        'Create or update a translation between a minified JavaScript path to the minified JavaScript and source map files.',
      tags: ['SourceMaps'],
    }),
    validator('param', type({ logId: 'string' })),
    validator(
      'form',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/uptimechecks',
    describeRoute({
      description: 'Required permission: `uptimechecks_read`',
      operationId: 'UptimeChecks_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(UptimeCheckSchema).array()) },
            'text/json': { schema: resolver(type(UptimeCheckSchema).array()) },
            'text/plain': { schema: resolver(type(UptimeCheckSchema).array()) },
          },
          description: 'Request for uptime checks successful.',
        },
        '401': { description: 'API key not valid or no access to resource.' },
        '402': { description: 'Tried to call the uptime checks API but the trial expired.' },
        '429': {
          description:
            'A maximum of 500 requests per minute and 3600 requests per hour are permitted',
        },
      },
      summary:
        'Fetch a list of uptime checks. Currently in closed beta. Get in contact to get access to this endpoint.',
      tags: ['UptimeChecks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
