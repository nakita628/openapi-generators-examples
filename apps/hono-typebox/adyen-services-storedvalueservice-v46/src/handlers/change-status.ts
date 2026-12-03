import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StoredValueStatusChangeRequestSchema } from '../components'

export const changeStatusHandler = new Hono().post(
  '/changeStatus',
  tbValidator('json', StoredValueStatusChangeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
