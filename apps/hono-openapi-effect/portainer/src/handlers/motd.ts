import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { MotdMotdSchema } from '../components'

export const motdHandler = new Hono().get(
  '/motd',
  describeRoute({
    description: '**Access policy**: restricted',
    operationId: 'MOTD',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(MotdMotdSchema)) },
        },
      },
    },
    security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    summary: 'fetches the message of the day',
    tags: ['motd'],
  }),
  (c) => { throw new Error('Not implemented') },
)
