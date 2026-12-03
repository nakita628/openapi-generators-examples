import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SearchRequestSchema } from '../components'

export const aiAlphaSearchMessagesHandler = new Hono().post(
  '/ai.alpha.search.messages',
  sValidator('json', SearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
