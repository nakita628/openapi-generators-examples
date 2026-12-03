import { Hono } from 'hono'
import { postRecoverHandler } from '../routes'

export const recoverHandler = new Hono().post(
  '/recover',
  postRecoverHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
