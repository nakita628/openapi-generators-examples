import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ServerSchema } from '../components'

export const serverHandler = new Hono()
  .get(
    '/server',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServerSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Fetch Server information',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/server',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServerSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Update Server information',
      tags: ['Server'],
    }),
    validator('json', Schema.toStandardSchemaV1(ServerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
