import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { VersionInfoSchema } from '../components'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    operationId: 'get_version',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(VersionInfoSchema)) },
        },
        description: 'Success.',
      },
    },
    summary: 'Get version information',
    tags: ['Monitoring'],
  }),
  (c) => { throw new Error('Not implemented') },
)
