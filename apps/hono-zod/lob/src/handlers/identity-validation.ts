import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  RecipientInputSchema,
  CompanyInputSchema,
  IdentityValidationWritableSchema,
} from '../components'

export const identityValidationHandler = new Hono().post(
  '/identity_validation',
  sValidator('json', IdentityValidationWritableSchema),
  sValidator('form', z.union([RecipientInputSchema, CompanyInputSchema])),
  (c) => { throw new Error('Not implemented') },
)
