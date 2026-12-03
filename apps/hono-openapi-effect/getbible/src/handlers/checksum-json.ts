import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ChecksumIndexSchema } from '../components'

export const checksumJsonHandler = new Hono().get(
  '/checksum.json',
  describeRoute({
    tags: ['checksums'],
    summary: 'Checksums of the translations',
    description: 'The SHA-1 checksum of every translation file, keyed by abbreviation.',
    operationId: 'listTranslationChecksums',
    responses: {
      '200': {
        description: 'Checksums of the translations',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChecksumIndexSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
