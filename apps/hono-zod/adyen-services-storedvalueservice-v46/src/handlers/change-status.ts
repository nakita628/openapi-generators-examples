import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StoredValueStatusChangeRequestSchema } from '../components'

export const changeStatusHandler = new Hono().post(
  '/changeStatus',
  sValidator('json', StoredValueStatusChangeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
