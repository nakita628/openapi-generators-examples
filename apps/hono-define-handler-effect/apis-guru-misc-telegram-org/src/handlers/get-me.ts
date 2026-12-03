import { Hono } from 'hono'
import { postGetMeHandler } from '../routes'

export const getMeHandler = new Hono().post(
  '/getMe',
  postGetMeHandler(async (c) => { throw new Error('Not implemented') }),
)
