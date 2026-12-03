import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { IdentityValidationWritableSchema } from '../components'

export const identityValidationHandler = new Hono().post(
  '/identity_validation',
  sValidator('json', IdentityValidationWritableSchema),
  sValidator('form', IdentityValidationWritableSchema),
  (c) => { throw new Error('Not implemented') },
)
