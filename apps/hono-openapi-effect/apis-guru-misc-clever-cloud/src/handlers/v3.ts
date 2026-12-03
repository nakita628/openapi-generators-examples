import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const v3Handler = new Hono()
  .get(
    '/v3/logs/:appId',
    describeRoute({
      description: 'Fetch the logs for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/drains',
    describeRoute({
      description: 'Fetch the logs drains for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/logs/:appId/drains',
    describeRoute({
      description: 'Add a log drain for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/drains/:idOrUrl',
    describeRoute({
      description: 'Fetch the logs drain by id or url for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/logs/:appId/drains/:idOrUrl',
    describeRoute({
      description: 'Delete the logs drain by id or url for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-chunked',
    describeRoute({
      description: 'Retrieve logs as they come through a chunked, never-ending response',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-socket',
    describeRoute({
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
