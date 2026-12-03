import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReferralDataSchema } from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/customer/partner-referrals',
    sValidator('json', Schema.toStandardSchemaV1(ReferralDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/partner-referrals/:partner_referral_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partner_referral_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
