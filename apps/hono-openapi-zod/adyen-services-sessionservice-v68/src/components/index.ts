import * as z from 'zod'

export const CreateSessionRequestSchema = z
  .strictObject({
    merchantAccount: z
      .string()
      .meta({ description: 'The unique identifier of your merchant account.' }),
    setupToken: z
      .string()
      .max(50000)
      .meta({
        description:
          'The setup token provided by the POS Mobile SDK. \n- When using the Android POS Mobile SDK, obtain the token through the `AuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS POS Mobile SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
      }),
    store: z
      .string()
      .meta({
        description:
          'The unique identifier of the store that you want to process transactions for.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateSessionRequest' })

export type CreateSessionRequest = z.infer<typeof CreateSessionRequestSchema>

export const CreateSessionResponseSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The unique identifier of the session.' }).exactOptional(),
    installationId: z
      .string()
      .meta({
        description:
          'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The unique identifier of your merchant account.' })
      .exactOptional(),
    sdkData: z
      .string()
      .meta({
        description:
          'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
      })
      .exactOptional(),
    store: z
      .string()
      .meta({
        description:
          'The unique identifier of the store that you want to process transactions for.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateSessionResponse' })

export type CreateSessionResponse = z.infer<typeof CreateSessionResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const PostSessionsCreateAuthSessionExample = {
  summary: 'Create a communication session',
  description:
    'Establish a communication session between the POS Mobile SDK and the Adyen payments platform',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    setupToken: 'SETUP_TOKEN',
    store: 'YOUR_STORE_ID',
  },
}
export const PostSessionsGeneric201Example = {
  summary: "Example response for request 'createAuthSession'",
  value: {
    id: 'APP_SESSION_ID',
    installationId: 'INSTALLATION_ID',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    store: 'YOUR_STORE_ID',
    sdkData: 'SDK_DATA_BLOB',
  },
}
