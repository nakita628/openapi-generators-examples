import { Hono } from 'hono'
import { postBadWordFilterHandler } from '../routes'

export const badWordFilterHandler = new Hono().post(
  '/bad-word-filter',
  postBadWordFilterHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
