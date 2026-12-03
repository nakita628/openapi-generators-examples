import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ReferralDataSchema } from '../components'

export const v2Handler = new Hono()
  .post('/v2/customer/partner-referrals', tbValidator('json', ReferralDataSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customer/partner-referrals/:partner_referral_id',
    tbValidator('param', Type.Object({ partner_referral_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
