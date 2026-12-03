import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CloseAccountRequestSchema } from '../components'

export const closeAccountHandler = new Hono().post(
  '/closeAccount',
  tbValidator('json', CloseAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
