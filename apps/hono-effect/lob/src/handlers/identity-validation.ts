import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IdentityValidationWritableSchema } from '../components'

export const identityValidationHandler = new Hono().post(
  '/identity_validation',
  sValidator('json', Schema.toStandardSchemaV1(IdentityValidationWritableSchema)),
  sValidator('form', Schema.toStandardSchemaV1(IdentityValidationWritableSchema)),
  (c) => { throw new Error('Not implemented') },
)
