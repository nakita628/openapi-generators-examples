import { Hono } from 'hono'
import {
  getRequestsHandler,
  postRequestsHandler,
  getRequestsFoldersPathHandler,
  deleteRequestsIdHandler,
} from '../routes'

export const requestsHandler = new Hono()
  .get(
    '/requests',
    getRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/requests',
    postRequestsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/folders/:path',
    getRequestsFoldersPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/requests/:id',
    deleteRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
