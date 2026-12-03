import { Hono } from 'hono'
import { postRandomNumberHandler } from '../routes'

export const randomNumberHandler = new Hono().post(
  '/RandomNumber',
  postRandomNumberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
