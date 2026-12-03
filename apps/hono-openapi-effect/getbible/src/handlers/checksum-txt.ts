import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { TabSeparatedIndexSchema } from '../components'

export const checksumTxtHandler = new Hono().get(
  '/checksum.txt',
  describeRoute({
    tags: ['checksums'],
    summary: 'Checksums of the translations as text',
    description:
      'The SHA-1 checksum of every translation file, one per line, with the columns: #, filename, sha.',
    operationId: 'listTranslationChecksumsText',
    responses: {
      '200': {
        description: 'Checksums of the translations as text',
        content: {
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(TabSeparatedIndexSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
