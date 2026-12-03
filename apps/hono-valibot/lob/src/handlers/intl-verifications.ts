import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IntlVerificationWritableSchema } from '../components'

export const intlVerificationsHandler = new Hono().post(
  '/intl_verifications',
  sValidator('header', v.partial(v.object({ 'x-lang-output': v.picklist(['native', 'match']) }))),
  sValidator('json', IntlVerificationWritableSchema),
  sValidator('form', IntlVerificationWritableSchema),
  (c) => { throw new Error('Not implemented') },
)
