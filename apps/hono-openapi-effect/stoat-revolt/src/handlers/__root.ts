import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { RevoltConfigSchema, ErrorSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['Core'],
    summary: 'Query Node',
    description: 'Fetch the server configuration for this Revolt instance.',
    operationId: 'root_root',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(RevoltConfigSchema)) },
        },
      },
      default: {
        description: 'An error occurred.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
