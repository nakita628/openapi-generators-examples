import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Sha1FileSchema } from '../components'

export const openapiShaHandler = new Hono().get(
  '/openapi.sha',
  describeRoute({
    tags: ['checksums'],
    summary: 'Checksum of this document',
    description: 'The SHA-1 checksum of openapi.json.',
    operationId: 'getOpenApiChecksum',
    responses: {
      '200': {
        description: 'Checksum of this document',
        content: { 'text/plain': { schema: resolver(Sha1FileSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
