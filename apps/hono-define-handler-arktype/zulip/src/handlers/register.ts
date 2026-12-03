import { Hono } from 'hono'
import { postRegisterHandler } from '../routes'

export const registerHandler = new Hono().post(
  '/register',
  postRegisterHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
