import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CancelRequestSchema } from '../components'

export const cancelHandler = new Hono().post(
  '/cancel',
  sValidator('json', CancelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
