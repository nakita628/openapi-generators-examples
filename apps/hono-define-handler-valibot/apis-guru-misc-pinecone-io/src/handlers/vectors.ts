import { Hono } from 'hono'
import {
  postVectorsDeleteHandler,
  postVectorsFetchHandler,
  postVectorsUpdateHandler,
  postVectorsUpsertHandler,
} from '../routes'

export const vectorsHandler = new Hono()
  .post(
    '/vectors/delete',
    postVectorsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vectors/fetch',
    postVectorsFetchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vectors/update',
    postVectorsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vectors/upsert',
    postVectorsUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
