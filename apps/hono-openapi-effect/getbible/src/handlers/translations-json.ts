import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { TranslationIndexSchema } from '../components'

export const translationsJsonHandler = new Hono().get(
  '/translations.json',
  describeRoute({
    tags: ['translations'],
    summary: 'Index of the translations',
    description:
      'Every translation in the tree with its details and checksum, keyed by abbreviation.',
    operationId: 'listTranslations',
    responses: {
      '200': {
        description: 'Index of the translations',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TranslationIndexSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
