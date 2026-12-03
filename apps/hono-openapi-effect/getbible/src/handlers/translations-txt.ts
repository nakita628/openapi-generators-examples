import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { TabSeparatedIndexSchema } from '../components'

export const translationsTxtHandler = new Hono().get(
  '/translations.txt',
  describeRoute({
    tags: ['translations'],
    summary: 'Index of the translations as text',
    description:
      'Every translation in the tree, one per line, with the columns: #, language, translation, abbreviation, direction, filename, sha.',
    operationId: 'listTranslationsText',
    responses: {
      '200': {
        description: 'Index of the translations as text',
        content: {
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(TabSeparatedIndexSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
