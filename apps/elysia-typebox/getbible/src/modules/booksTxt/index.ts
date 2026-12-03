import { Elysia, t } from 'elysia'
import { BooksTxtModel } from './model'

export const booksTxt = new Elysia().get('/:abbreviation/books.txt', ({ params }) => { throw new Error('Not implemented') }, {
  params: BooksTxtModel.listBooksTextParams,
  response: { 200: t.Void(), 404: t.Void() },
  detail: {
    tags: ['books'],
    summary: 'Index of the books of a translation as text',
    description:
      'Every book of the translation, one per line, with the columns: #, language, translation, abbreviation, direction, name, filename, sha.',
    operationId: 'listBooksText',
  },
})
