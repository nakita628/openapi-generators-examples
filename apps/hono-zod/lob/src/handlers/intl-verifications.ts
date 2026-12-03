import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  MultipleComponentsIntlSchema,
  SingleLineAddressIntlSchema,
  IntlVerificationWritableSchema,
} from '../components'

export const intlVerificationsHandler = new Hono().post(
  '/intl_verifications',
  sValidator('header', z.object({ 'x-lang-output': z.enum(['native', 'match']).exactOptional() })),
  sValidator('json', IntlVerificationWritableSchema),
  sValidator('form', z.union([MultipleComponentsIntlSchema, SingleLineAddressIntlSchema])),
  (c) => { throw new Error('Not implemented') },
)
