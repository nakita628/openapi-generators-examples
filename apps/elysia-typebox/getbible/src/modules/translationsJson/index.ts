import { Elysia } from 'elysia'
import {
  DirectionSchema,
  Sha1Schema,
  TranslationIndexSchema,
  TranslationSummarySchema,
} from '../../components/schemas'
import { TranslationsJsonModel } from './model'

export const translationsJson = new Elysia()
  .model({
    Direction: DirectionSchema,
    Sha1: Sha1Schema,
    TranslationIndex: TranslationIndexSchema,
    TranslationSummary: TranslationSummarySchema,
  })
  .get('/translations.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TranslationIndex' },
    detail: {
      tags: ['translations'],
      summary: 'Index of the translations',
      description:
        'Every translation in the tree with its details and checksum, keyed by abbreviation.',
      operationId: 'listTranslations',
    },
  })
