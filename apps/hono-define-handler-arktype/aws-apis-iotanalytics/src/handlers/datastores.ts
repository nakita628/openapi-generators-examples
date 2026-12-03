import { Hono } from 'hono'
import {
  getDatastoresHandler,
  postDatastoresHandler,
  getDatastoresDatastoreNameHandler,
  putDatastoresDatastoreNameHandler,
  deleteDatastoresDatastoreNameHandler,
} from '../routes'

export const datastoresHandler = new Hono()
  .get(
    '/datastores',
    getDatastoresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datastores',
    postDatastoresHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datastores/:datastoreName',
    getDatastoresDatastoreNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/datastores/:datastoreName',
    putDatastoresDatastoreNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/datastores/:datastoreName',
    deleteDatastoresDatastoreNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
