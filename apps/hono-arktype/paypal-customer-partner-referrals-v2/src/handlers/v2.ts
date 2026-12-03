import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReferralDataSchema } from '../components'

export const v2Handler = new Hono()
  .post('/v2/customer/partner-referrals', sValidator('json', ReferralDataSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/customer/partner-referrals/:partner_referral_id',
    sValidator('param', type({ partner_referral_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
