import { Elysia, t } from 'elysia'
import { KycCheckSchema, KycResponseSchema } from '../../components/schemas'
import { KycModel } from './model'

export const kyc = new Elysia()
  .model({ KycCheck: KycCheckSchema, KycResponse: KycResponseSchema })
  .get('/kyc', () => { throw new Error('Not implemented') }, {
    response: { 200: 'KycResponse', 204: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['kyc'],
      description:
        '<span class="tablenote"><b>Note:</b>This method was originally created to see which onboarding requirements were still pending for sellers being onboarded for eBay managed payments, but now that all seller accounts are onboarded globally, this method should now just returne an empty payload with a <code>204 No Content</code> HTTP status code. </span>',
      operationId: 'getKYC',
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
