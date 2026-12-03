import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AdjustAuthorisationRequestSchema } from '../components'

export const adjustAuthorisationHandler = new Hono().post(
  '/adjustAuthorisation',
  sValidator('json', Schema.toStandardSchemaV1(AdjustAuthorisationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
