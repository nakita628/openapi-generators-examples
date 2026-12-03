import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CloseAccountRequestSchema } from '../components'

export const closeAccountHandler = new Hono().post(
  '/closeAccount',
  sValidator('json', CloseAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
