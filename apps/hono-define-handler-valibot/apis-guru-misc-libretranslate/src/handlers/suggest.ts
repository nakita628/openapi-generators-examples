import { Hono } from 'hono'
import { postSuggestHandler } from '../routes'

export const suggestHandler = new Hono().post(
  '/suggest',
  postSuggestHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
