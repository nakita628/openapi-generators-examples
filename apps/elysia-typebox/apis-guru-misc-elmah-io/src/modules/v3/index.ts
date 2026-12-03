import { Elysia, t } from 'elysia'
import {
  BreadcrumbSchema,
  CreateBulkMessageResultSchema,
  CreateDeploymentSchema,
  CreateDeploymentResultSchema,
  CreateHeartbeatSchema,
  CreateLogSchema,
  CreateLogResultSchema,
  CreateMessageSchema,
  CreateMessageResultSchema,
  DeploymentSchema,
  ItemSchema,
  LogSchema,
  MessageSchema,
  MessageOverviewSchema,
  MessagesResultSchema,
  SearchSchema,
  UptimeCheckSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    Breadcrumb: BreadcrumbSchema,
    CreateBulkMessageResult: CreateBulkMessageResultSchema,
    CreateDeployment: CreateDeploymentSchema,
    CreateDeploymentResult: CreateDeploymentResultSchema,
    CreateHeartbeat: CreateHeartbeatSchema,
    CreateLog: CreateLogSchema,
    CreateLogResult: CreateLogResultSchema,
    CreateMessage: CreateMessageSchema,
    CreateMessageResult: CreateMessageResultSchema,
    Deployment: DeploymentSchema,
    Item: ItemSchema,
    Log: LogSchema,
    Message: MessageSchema,
    MessageOverview: MessageOverviewSchema,
    MessagesResult: MessagesResultSchema,
    Search: SearchSchema,
    UptimeCheck: UptimeCheckSchema,
  })
  .get('/v3/deployments', () => { throw new Error('Not implemented') }, {
    response: {
      200: V3Model.Deployments_GetAllResponse200,
      401: t.Void(),
      402: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Deployments'],
      summary: 'Fetch a list of deployments.',
      description: 'Required permission: `deployments_read`',
      operationId: 'Deployments_GetAll',
    },
  })
  .post('/v3/deployments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDeployment',
    response: {
      201: 'CreateDeploymentResult',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Deployments'],
      summary: 'Create a new deployment.',
      description: 'Required permission: `deployments_write`',
      operationId: 'Deployments_Create',
    },
  })
  .get('/v3/deployments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.Deployments_GetParams,
    response: { 200: 'Deployment', 400: t.Void(), 401: t.Void(), 402: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Deployments'],
      summary: 'Fetch a deployment by its ID.',
      description: 'Required permission: `deployments_read`',
      operationId: 'Deployments_Get',
    },
  })
  .delete('/v3/deployments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.Deployments_DeleteParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Deployments'],
      summary: 'Delete a deployment by its ID.',
      description:
        "This endpoint doesn't clear the version number of messages already annotated with this deployment version.<br/><br/>Required permission: `deployments_delete`",
      operationId: 'Deployments_Delete',
    },
  })
  .post('/v3/heartbeats/:logId/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.Heartbeats_CreateParams,
    body: 'CreateHeartbeat',
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Heartbeats'],
      summary: 'Create a new heartbeat.',
      description: 'Required permission: `heartbeats_write`',
      operationId: 'Heartbeats_Create',
    },
  })
  .get('/v3/logs', () => { throw new Error('Not implemented') }, {
    response: { 200: V3Model.Logs_GetAllResponse200, 401: t.Void(), 402: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Fetch a list of logs.',
      description: 'Required permission: `logs_read`',
      operationId: 'Logs_GetAll',
    },
  })
  .post('/v3/logs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateLog',
    response: {
      201: 'CreateLogResult',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Logs'],
      summary: 'Create a new log.',
      description: 'Required permission: `logs_write`',
      operationId: 'Logs_Create',
    },
  })
  .get('/v3/logs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.Logs_GetParams,
    response: { 200: 'Log', 401: t.Void(), 402: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Fetch a log by its ID.',
      description: 'Required permission: `logs_read`',
      operationId: 'Logs_Get',
    },
  })
  .get('/v3/logs/:id/_diagnose', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.Logs_DiagnoseParams,
    response: {
      200: V3Model.Logs_DiagnoseResponse200,
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Logs'],
      summary: 'Help diagnose logging problems.',
      description: 'Required permission: `messages_write`',
      operationId: 'Logs_Diagnose',
    },
  })
  .post('/v3/logs/:id/_disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.Logs_DisableParams,
    response: { 200: t.Void(), 401: t.Void(), 402: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Disable a log by its ID.',
      description: 'Required permission: `logs_write`',
      operationId: 'Logs_Disable',
    },
  })
  .post('/v3/logs/:id/_enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.Logs_EnableParams,
    response: { 200: t.Void(), 401: t.Void(), 402: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Enable a log by its ID.',
      description: 'Required permission: `logs_write`',
      operationId: 'Logs_Enable',
    },
  })
  .get('/v3/messages/:logId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Messages_GetAllParams,
    query: V3Model.Messages_GetAllQuery,
    response: { 200: 'MessagesResult', 400: t.Void(), 401: t.Void(), 402: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Messages'],
      summary: 'Fetch messages from a log.',
      description: 'Required permission: `messages_read`',
      operationId: 'Messages_GetAll',
    },
  })
  .post('/v3/messages/:logId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.Messages_CreateParams,
    body: 'CreateMessage',
    response: {
      200: 'CreateMessageResult',
      201: 'CreateMessageResult',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      413: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Messages'],
      summary: 'Create a new message.',
      description: 'Required permission: `messages_write`',
      operationId: 'Messages_Create',
    },
  })
  .delete('/v3/messages/:logId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.Messages_DeleteAllParams,
    body: 'Search',
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Messages'],
      summary: 'Deletes a list of messages by logid and query.',
      description: 'Required permission: `messages_delete`',
      operationId: 'Messages_DeleteAll',
    },
  })
  .post('/v3/messages/:logId/_bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.Messages_CreateBulkParams,
    body: V3Model.Messages_CreateBulkBody,
    response: {
      200: V3Model.Messages_CreateBulkResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Messages'],
      summary: 'Create one or more new messages.',
      description: 'Required permission: `messages_write`',
      operationId: 'Messages_CreateBulk',
    },
  })
  .post('/v3/messages/:logId/_fix', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.Messages_FixAllParams,
    body: 'Search',
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Messages'],
      summary: 'Mark a list of messages as fixed by logid and query.',
      description: 'Required permission: `messages_write`',
      operationId: 'Messages_FixAll',
    },
  })
  .get('/v3/messages/:logId/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.Messages_GetParams,
    response: {
      200: 'Message',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Messages'],
      summary: 'Fetch a message by its ID.',
      description: 'Required permission: `messages_read`',
      operationId: 'Messages_Get',
    },
  })
  .delete('/v3/messages/:logId/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.Messages_DeleteParams,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Messages'],
      summary: 'Delete a message by its ID.',
      description: 'Required permission: `messages_delete`',
      operationId: 'Messages_Delete',
    },
  })
  .post('/v3/messages/:logId/:id/_fix', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.Messages_FixParams,
    query: V3Model.Messages_FixQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Messages'],
      summary: 'Fix a message by its ID.',
      description: 'Required permission: `messages_write`',
      operationId: 'Messages_Fix',
    },
  })
  .post('/v3/messages/:logId/:id/_hide', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.Messages_HideParams,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Messages'],
      summary: 'Hide a message by its ID.',
      description: 'Required permission: `messages_write`',
      operationId: 'Messages_Hide',
    },
  })
  .post('/v3/sourcemaps/:logId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.SourceMaps_CreateOrUpdateParams,
    body: V3Model.SourceMaps_CreateOrUpdateBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['SourceMaps'],
      summary:
        'Create or update a translation between a minified JavaScript path to the minified JavaScript and source map files.',
      description: 'Required permission: `sourcemaps_write`',
      operationId: 'SourceMaps_CreateOrUpdate',
    },
  })
  .get('/v3/uptimechecks', () => { throw new Error('Not implemented') }, {
    response: {
      200: V3Model.UptimeChecks_GetAllResponse200,
      401: t.Void(),
      402: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['UptimeChecks'],
      summary:
        'Fetch a list of uptime checks. Currently in closed beta. Get in contact to get access to this endpoint.',
      description: 'Required permission: `uptimechecks_read`',
      operationId: 'UptimeChecks_GetAll',
    },
  })
