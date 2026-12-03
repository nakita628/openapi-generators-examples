import { Hono } from 'hono'
import {
  postV2CustomerPartnerReferralsHandler,
  getV2CustomerPartnerReferralsPartnerReferralIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/customer/partner-referrals',
    postV2CustomerPartnerReferralsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/partner-referrals/:partner_referral_id',
    getV2CustomerPartnerReferralsPartnerReferralIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
