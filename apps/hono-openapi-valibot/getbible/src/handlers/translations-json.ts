import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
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
        content: { 'application/json': { schema: resolver(TranslationIndexSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
