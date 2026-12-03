import { Hono } from 'hono'
import { postOneOfWithTypeHandler } from '../routes'

export const oneOfWithTypeHandler = new Hono().post(
  '/one-of-with-type',
  postOneOfWithTypeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
