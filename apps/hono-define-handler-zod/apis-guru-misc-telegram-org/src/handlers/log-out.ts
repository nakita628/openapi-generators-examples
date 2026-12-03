import { Hono } from 'hono'
import { postLogOutHandler } from '../routes'

export const logOutHandler = new Hono().post(
  '/logOut',
  postLogOutHandler(async (c) => { throw new Error('Not implemented') }),
)
