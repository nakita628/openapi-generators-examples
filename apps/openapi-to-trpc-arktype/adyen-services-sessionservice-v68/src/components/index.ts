import { type } from 'arktype'

export const CreateSessionRequestSchema = type({
  merchantAccount: type('string').describe('The unique identifier of your merchant account.'),
  setupToken: type('string')
    .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))
    .describe(
      'The setup token provided by the POS Mobile SDK. \n- When using the Android POS Mobile SDK, obtain the token through the `AuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS POS Mobile SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
    ),
  'store?': type('string').describe(
    'The unique identifier of the store that you want to process transactions for.',
  ),
  '+': 'reject',
})

export type CreateSessionRequestSchema = typeof CreateSessionRequestSchema.infer

export const CreateSessionResponseSchema = type({
  'id?': type('string').describe('The unique identifier of the session.'),
  'installationId?': type('string').describe(
    'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
  ),
  'merchantAccount?': type('string').describe('The unique identifier of your merchant account.'),
  'sdkData?': type('string').describe(
    'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
  ),
  'store?': type('string').describe(
    'The unique identifier of the store that you want to process transactions for.',
  ),
  '+': 'reject',
})

export type CreateSessionResponseSchema = typeof CreateSessionResponseSchema.infer
