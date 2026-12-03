import { Hono } from 'hono'
import { postClientRegisterHandler } from '../routes'

export const clientHandler = new Hono().post(
  '/client/register',
  postClientRegisterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
