import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SearchRequestSchema } from '../components'

export const aiAlphaSearchMessagesHandler = new Hono().post(
  '/ai.alpha.search.messages',
  tbValidator('json', SearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
