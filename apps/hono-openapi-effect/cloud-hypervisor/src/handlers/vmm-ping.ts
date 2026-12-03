import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { VmmPingResponseSchema } from '../components'

export const vmmPingHandler = new Hono().get(
  '/vmm.ping',
  describeRoute({
    summary: 'Ping the VMM to check for API server availability',
    responses: {
      '200': {
        description: 'The VMM information',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(VmmPingResponseSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
