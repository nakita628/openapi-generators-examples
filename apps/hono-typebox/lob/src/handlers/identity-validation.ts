import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { IdentityValidationWritableSchema } from '../components'

export const identityValidationHandler = new Hono().post(
  '/identity_validation',
  tbValidator('json', IdentityValidationWritableSchema),
  tbValidator('form', IdentityValidationWritableSchema),
  (c) => { throw new Error('Not implemented') },
)
