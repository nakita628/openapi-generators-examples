import { Elysia, t } from 'elysia'
import {
  SellerEligibilityMultiProgramResponseSchema,
  SellerEligibilityResponseSchema,
} from '../../components/schemas'
import { AdvertisingEligibilityModel } from './model'

export const advertisingEligibility = new Elysia()
  .model({
    SellerEligibilityMultiProgramResponse: SellerEligibilityMultiProgramResponseSchema,
    SellerEligibilityResponse: SellerEligibilityResponseSchema,
  })
  .get('/advertising_eligibility', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdvertisingEligibilityModel.getAdvertisingEligibilityQuery,
    headers: AdvertisingEligibilityModel.getAdvertisingEligibilityHeaders,
    response: { 200: 'SellerEligibilityMultiProgramResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['advertising_eligibility'],
      description:
        'This method allows developers to check the seller eligibility status for eBay advertising programs.',
      operationId: 'getAdvertisingEligibility',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
    },
  })
