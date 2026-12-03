import { Elysia, t } from 'elysia'
import {
  PaymentsProgramOnboardingResponseSchema,
  PaymentsProgramOnboardingStepsSchema,
  PaymentsProgramResponseSchema,
} from '../../components/schemas'
import { PaymentsProgramModel } from './model'

export const paymentsProgram = new Elysia()
  .model({
    PaymentsProgramOnboardingResponse: PaymentsProgramOnboardingResponseSchema,
    PaymentsProgramOnboardingSteps: PaymentsProgramOnboardingStepsSchema,
    PaymentsProgramResponse: PaymentsProgramResponseSchema,
  })
  .get('/payments_program/:marketplace_id/:payments_program_type', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsProgramModel.getPaymentsProgramParams,
    response: { 200: 'PaymentsProgramResponse', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['payments_program'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is no longer applicable, as all seller accounts globally have been enabled for the new eBay payment and checkout flow.</span><br/><br/>This method returns whether or not the user is opted-in to the specified payments program. Sellers opt-in to payments programs by marketplace and you use the <b>marketplace_id</b> path parameter to specify the marketplace of the status flag you want returned.',
      operationId: 'getPaymentsProgram',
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
  .get('/payments_program/:marketplace_id/:payments_program_type/onboarding', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsProgramModel.getPaymentsProgramOnboardingParams,
    response: {
      200: 'PaymentsProgramOnboardingResponse',
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['onboarding'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is no longer applicable, as all seller accounts globally have been enabled for the new eBay payment and checkout flow.</span><br/><br/>This method retrieves a seller\'s onboarding status for a payments program for a specified marketplace. The overall onboarding status of the seller and the status of each onboarding step is returned.',
      operationId: 'getPaymentsProgramOnboarding',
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
