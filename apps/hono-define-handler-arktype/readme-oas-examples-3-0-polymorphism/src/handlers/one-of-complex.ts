import { Hono } from 'hono'
import { postOneOfComplexHandler } from '../routes'

export const oneOfComplexHandler = new Hono().post(
  '/one-of-complex',
  postOneOfComplexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
