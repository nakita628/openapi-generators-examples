import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CancelRequestSchema } from '../components'

export const cancelHandler = new Hono().post(
  '/cancel',
  tbValidator('json', CancelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
