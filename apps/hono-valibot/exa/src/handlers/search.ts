import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SearchRequestSchema } from '../components'

export const searchHandler = new Hono().post(
  '/search',
  sValidator('json', SearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
