import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeploymentSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeploymentSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DeploymentSchema))),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateDeploymentResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateDeploymentResultSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(CreateDeploymentResultSchema)),
            },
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
    validator('json', Schema.toStandardSchemaV1(CreateDeploymentSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploymentSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(DeploymentSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(DeploymentSchema)) },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, logId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateHeartbeatSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LogSchema))),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LogSchema))) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LogSchema))) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLogResultSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(CreateLogResultSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(CreateLogResultSchema)) },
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
    validator('json', Schema.toStandardSchemaV1(CreateLogSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(LogSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(LogSchema)) },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessagesResultSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(MessagesResultSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(MessagesResultSchema)) },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateMessageResultSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(CreateMessageResultSchema)) },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(CreateMessageResultSchema)),
            },
          },
          description: 'Message was not created.',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateMessageResultSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(CreateMessageResultSchema)) },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(CreateMessageResultSchema)),
            },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateMessageSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SearchSchema)),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CreateBulkMessageResultSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CreateBulkMessageResultSchema)),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CreateBulkMessageResultSchema)),
              ),
            },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(CreateMessageSchema))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SearchSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, logId: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, logId: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, logId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, logId: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ logId: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UptimeCheckSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UptimeCheckSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UptimeCheckSchema))),
            },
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
