import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SearchRequestSchema } from '../components'

export const searchHandler = new Hono().post(
  '/search',
  tbValidator('json', SearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
