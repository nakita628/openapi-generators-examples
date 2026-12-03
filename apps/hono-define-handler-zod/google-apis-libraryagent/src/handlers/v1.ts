import { Hono } from 'hono'
import {
  getV1ShelvesHandler,
  getV1NameHandler,
  postV1NameBorrowHandler,
  postV1NameReturnHandler,
  getV1ParentBooksHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/shelves',
    getV1ShelvesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:borrow',
    postV1NameBorrowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:return',
    postV1NameReturnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/books',
    getV1ParentBooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
