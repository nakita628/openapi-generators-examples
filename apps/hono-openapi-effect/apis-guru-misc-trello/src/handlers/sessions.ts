import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SessionsSchema, SessionsStatusSchema } from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    describeRoute({
      operationId: 'addSessions',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addSessions()',
      tags: ['session'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SessionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/socket',
    describeRoute({
      description:
        'This is the route for WebSocket requests.  See the socket API reference for a description of WebSocket usage.',
      operationId: 'getSessionsSocket',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getSessionsSocket()',
      tags: ['session'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession',
    describeRoute({
      operationId: 'updateSessionsByIdSession',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateSessionsByIdSession()',
      tags: ['session'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idSession: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SessionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession/status',
    describeRoute({
      operationId: 'updateSessionsStatusByIdSession',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateSessionsStatusByIdSession()',
      tags: ['session'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idSession: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SessionsStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
