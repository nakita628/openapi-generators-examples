import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { VersionInfoSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    summary: 'Returns information about the running Qdrant instance',
    description: 'Returns information about the running Qdrant instance like version and commit id',
    operationId: 'root',
    tags: ['Service'],
    responses: {
      '200': {
        description: 'Qdrant server version information',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(VersionInfoSchema)) },
        },
      },
      '4XX': { description: 'error' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
