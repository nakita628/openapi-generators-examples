import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IntlVerificationWritableSchema } from '../components'

export const intlVerificationsHandler = new Hono().post(
  '/intl_verifications',
  sValidator('header', type({ 'x-lang-output?': "'native' | 'match'" })),
  sValidator('json', IntlVerificationWritableSchema),
  sValidator('form', IntlVerificationWritableSchema),
  (c) => { throw new Error('Not implemented') },
)
