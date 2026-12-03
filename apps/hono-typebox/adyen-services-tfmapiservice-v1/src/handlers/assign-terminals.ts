import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AssignTerminalsRequestSchema } from '../components'

export const assignTerminalsHandler = new Hono().post(
  '/assignTerminals',
  tbValidator('json', AssignTerminalsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
