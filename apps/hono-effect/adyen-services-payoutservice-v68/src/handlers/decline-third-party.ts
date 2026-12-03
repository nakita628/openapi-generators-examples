import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ModifyRequestSchema } from '../components'

export const declineThirdPartyHandler = new Hono().post(
  '/declineThirdParty',
  sValidator('json', Schema.toStandardSchemaV1(ModifyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
