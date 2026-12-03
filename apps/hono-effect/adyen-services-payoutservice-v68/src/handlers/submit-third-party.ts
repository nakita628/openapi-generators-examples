import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SubmitRequestSchema } from '../components'

export const submitThirdPartyHandler = new Hono().post(
  '/submitThirdParty',
  sValidator('json', Schema.toStandardSchemaV1(SubmitRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
