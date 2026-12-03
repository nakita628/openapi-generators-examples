import { Elysia, t } from 'elysia'
import { TranslationsTxtModel } from './model'

export const translationsTxt = new Elysia().get('/translations.txt', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['translations'],
    summary: 'Index of the translations as text',
    description:
      'Every translation in the tree, one per line, with the columns: #, language, translation, abbreviation, direction, filename, sha.',
    operationId: 'listTranslationsText',
  },
})
