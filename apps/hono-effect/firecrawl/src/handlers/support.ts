import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SupportAskRequestSchema } from '../components'

export const supportHandler = new Hono().post(
  '/support/ask',
  sValidator('json', Schema.toStandardSchemaV1(SupportAskRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
