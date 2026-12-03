import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Sha1FileSchema } from '../components'

export const checksumShaHandler = new Hono().get(
  '/checksum.sha',
  describeRoute({
    tags: ['checksums'],
    summary: 'Checksum of the checksums of the translations',
    description: 'The SHA-1 checksum of checksum.json.',
    operationId: 'getTranslationChecksumIndexChecksum',
    responses: {
      '200': {
        description: 'Checksum of the checksums of the translations',
        content: { 'text/plain': { schema: resolver(Sha1FileSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
