import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AssignTerminalsRequestSchema } from '../components'

export const assignTerminalsHandler = new Hono().post(
  '/assignTerminals',
  sValidator('json', Schema.toStandardSchemaV1(AssignTerminalsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
