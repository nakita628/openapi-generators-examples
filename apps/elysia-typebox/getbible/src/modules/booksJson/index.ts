import { Elysia, t } from 'elysia'
import {
  BookIndexSchema,
  BookSummarySchema,
  DirectionSchema,
  Sha1Schema,
} from '../../components/schemas'
import { BooksJsonModel } from './model'

export const booksJson = new Elysia()
  .model({
    BookIndex: BookIndexSchema,
    BookSummary: BookSummarySchema,
    Direction: DirectionSchema,
    Sha1: Sha1Schema,
  })
  .get('/:abbreviation/books.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: BooksJsonModel.listBooksParams,
    response: { 200: 'BookIndex', 404: t.Void() },
    detail: {
      tags: ['books'],
      summary: 'Index of the books of a translation',
      description:
        'Every book of the translation with its details and checksum, keyed by book number.',
      operationId: 'listBooks',
    },
  })
