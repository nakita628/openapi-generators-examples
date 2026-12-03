import { Hono } from 'hono'
import { getBooksHandler, getBooksIdSentencesHandler } from '../routes'

export const booksHandler = new Hono()
  .get(
    '/books',
    getBooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/books/:id/sentences',
    getBooksIdSentencesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
