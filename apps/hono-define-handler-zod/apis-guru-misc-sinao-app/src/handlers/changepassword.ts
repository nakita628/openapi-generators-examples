import { Hono } from 'hono'
import { postChangepasswordHandler } from '../routes'

export const changepasswordHandler = new Hono().post(
  '/changepassword',
  postChangepasswordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
