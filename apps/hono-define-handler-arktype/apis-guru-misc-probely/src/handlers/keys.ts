import { Hono } from 'hono'
import {
  getKeysIndexHandler,
  postKeysIndexHandler,
  getKeysIdIndexHandler,
  deleteKeysIdIndexHandler,
} from '../routes'

export const keysHandler = new Hono()
  .get(
    '/keys/',
    getKeysIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/keys/',
    postKeysIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/:id/',
    getKeysIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/keys/:id/',
    deleteKeysIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
