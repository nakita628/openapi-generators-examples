import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CancelRequestSchema } from '../components'

export const cancelHandler = new Hono().post(
  '/cancel',
  sValidator('json', Schema.toStandardSchemaV1(CancelRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
