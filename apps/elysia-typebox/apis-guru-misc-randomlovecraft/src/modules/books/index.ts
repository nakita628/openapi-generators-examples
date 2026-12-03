import { Elysia } from 'elysia'
import { BookSchema, SentenceSchema } from '../../components/schemas'
import { BooksModel } from './model'

export const books = new Elysia()
  .model({ Book: BookSchema, Sentence: SentenceSchema })
  .get('/books', () => { throw new Error('Not implemented') }, {
    response: { 200: BooksModel.getBooksResponse200 },
    detail: { tags: ['Books'], summary: 'List all books', operationId: 'get-books' },
  })
  .get('/books/:id/sentences', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BooksModel.getSentencesFromBookParams,
    query: BooksModel.getSentencesFromBookQuery,
    response: { 200: BooksModel.getSentencesFromBookResponse200 },
    detail: {
      tags: ['Sentences'],
      summary: 'Random sentences from a specific book',
      operationId: 'get-sentences-from-book',
    },
  })
