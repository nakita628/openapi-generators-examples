import { Hono } from 'hono'
import {
  getIndexesHandler,
  postIndexesHandler,
  getIndexesIndexNameHandler,
  deleteIndexesIndexNameHandler,
  patchIndexesIndexNameHandler,
  getIndexesIndexNameBackupsHandler,
  postIndexesIndexNameBackupsHandler,
  postIndexesCreateForModelHandler,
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
    '/indexes/:index_name',
    getIndexesIndexNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/indexes/:index_name',
    deleteIndexesIndexNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/indexes/:index_name',
    patchIndexesIndexNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexes/:index_name/backups',
    getIndexesIndexNameBackupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/:index_name/backups',
    postIndexesIndexNameBackupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indexes/create-for-model',
    postIndexesCreateForModelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
