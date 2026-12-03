import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { VersionSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Get the version information of this API.',
    operationId: 'getVersion',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(VersionSchema)) },
        },
        description: 'Success. Requested data returned.',
      },
    },
    security: [{ 'access-token': [] }],
    summary: 'Version information',
    tags: ['API root'],
  }),
  (c) => { throw new Error('Not implemented') },
)
