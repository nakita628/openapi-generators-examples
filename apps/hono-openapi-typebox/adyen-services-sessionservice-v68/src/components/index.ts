import { Type, type Static } from 'typebox'

export const CreateSessionRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description: 'The unique identifier of your merchant account.',
    }),
    setupToken: Type.String({
      maxLength: 50000,
      description:
        'The setup token provided by the POS Mobile SDK. \n- When using the Android POS Mobile SDK, obtain the token through the `AuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS POS Mobile SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
    }),
    store: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the store that you want to process transactions for.',
      }),
    ),
  },
  { ref: 'CreateSessionRequest', additionalProperties: false },
)

export type CreateSessionRequest = Static<typeof CreateSessionRequestSchema>

export const CreateSessionResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique identifier of the session.' })),
    installationId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
      }),
    ),
    merchantAccount: Type.Optional(
      Type.String({ description: 'The unique identifier of your merchant account.' }),
    ),
    sdkData: Type.Optional(
      Type.String({
        description:
          'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
      }),
    ),
    store: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the store that you want to process transactions for.',
      }),
    ),
  },
  { ref: 'CreateSessionResponse', additionalProperties: false },
)

export type CreateSessionResponse = Static<typeof CreateSessionResponseSchema>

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
