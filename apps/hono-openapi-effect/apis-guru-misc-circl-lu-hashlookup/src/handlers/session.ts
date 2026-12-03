import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const sessionHandler = new Hono()
  .get(
    '/session/create/:name',
    describeRoute({
      description:
        'Create a session key to keep search context. The session is attached to a name. After the session is created, the header `hashlookup_session` can be set to the session name.',
      operationId: 'get_session_create',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Expecting a name for the session' },
        '500': { description: 'Session feature is not enabled' },
      },
      tags: ['default'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/session/get/:name',
    describeRoute({
      description: 'Return set of matching and non-matching hashes from a session.',
      operationId: 'get_session_matches',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Expecting a name for the session' },
        '500': { description: 'Session feature is not enabled' },
      },
      tags: ['default'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
