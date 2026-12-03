import { Hono } from 'hono'
import { postUnpackHandler } from '../routes'

export const unpackHandler = new Hono().post(
  '/unpack',
  postUnpackHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
