import { Hono } from 'hono'
import {
  getUserRequestsHandler,
  postUserRequestsHandler,
  getUserRequestsIdHandler,
  deleteUserRequestsIdHandler,
} from '../routes'

export const userRequestsHandler = new Hono()
  .get(
    '/user_requests',
    getUserRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user_requests',
    postUserRequestsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_requests/:id',
    getUserRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user_requests/:id',
    deleteUserRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
