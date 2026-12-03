import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { QueryRequestSchema } from '../components'

export const queryHandler = new Hono().post(
  '/query',
  sValidator('json', QueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
