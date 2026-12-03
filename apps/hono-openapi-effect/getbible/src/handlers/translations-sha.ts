import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { Sha1FileSchema } from '../components'

export const translationsShaHandler = new Hono().get(
  '/translations.sha',
  describeRoute({
    tags: ['checksums'],
    summary: 'Checksum of the index of the translations',
    description: 'The SHA-1 checksum of translations.json.',
    operationId: 'getTranslationIndexChecksum',
    responses: {
      '200': {
        description: 'Checksum of the index of the translations',
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Sha1FileSchema)) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
