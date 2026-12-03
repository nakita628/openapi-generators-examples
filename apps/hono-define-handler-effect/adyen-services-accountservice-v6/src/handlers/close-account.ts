import { Hono } from 'hono'
import { postCloseAccountHandler } from '../routes'

export const closeAccountHandler = new Hono().post(
  '/closeAccount',
  postCloseAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
