import { Hono } from 'hono'
import { postAnyOfWithTypeHandler } from '../routes'

export const anyOfWithTypeHandler = new Hono().post(
  '/any-of-with-type',
  postAnyOfWithTypeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
