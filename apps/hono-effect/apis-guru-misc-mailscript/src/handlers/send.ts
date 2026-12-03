import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SendRequestSchema } from '../components'

export const sendHandler = new Hono().post(
  '/send',
  sValidator('json', Schema.toStandardSchemaV1(SendRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
