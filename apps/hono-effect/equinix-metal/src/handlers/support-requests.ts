import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SupportRequestInputSchema } from '../components'

export const supportRequestsHandler = new Hono().post(
  '/support-requests',
  sValidator('json', Schema.toStandardSchemaV1(SupportRequestInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
