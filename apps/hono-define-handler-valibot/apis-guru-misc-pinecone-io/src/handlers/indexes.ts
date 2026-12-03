import { Hono } from 'hono'
import {
  getIndexesHandler,
  postIndexesHandler,
  getIndexesIndexNameHandler,
  deleteIndexesIndexNameHandler,
  patchIndexesIndexNameHandler,
} from '../routes'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    getIndexesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes',
    postIndexesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:indexName',
    getIndexesIndexNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:indexName',
    deleteIndexesIndexNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/:indexName',
    patchIndexesIndexNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
