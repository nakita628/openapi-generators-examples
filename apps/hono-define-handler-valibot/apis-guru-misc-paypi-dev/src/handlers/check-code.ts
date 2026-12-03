import { Hono } from 'hono'
import { postCheckCodeHandler } from '../routes'

export const checkCodeHandler = new Hono().post(
  '/checkCode',
  postCheckCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
