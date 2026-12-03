import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AssignTerminalsRequestSchema } from '../components'

export const assignTerminalsHandler = new Hono().post(
  '/assignTerminals',
  sValidator('json', AssignTerminalsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
