import { t } from 'elysia'

export const CreateSessionRequestSchema = t.Object(
  {
    merchantAccount: t.String({ description: 'The unique identifier of your merchant account.' }),
    setupToken: t.String({
      maxLength: 50000,
      description:
        'The setup token provided by the POS Mobile SDK. \n- When using the Android POS Mobile SDK, obtain the token through the `AuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS POS Mobile SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
    }),
    store: t.Optional(
      t.String({
        description:
          'The unique identifier of the store that you want to process transactions for.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateSessionResponseSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The unique identifier of the session.' })),
    installationId: t.Optional(
      t.String({
        description:
          'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
      }),
    ),
    merchantAccount: t.Optional(
      t.String({ description: 'The unique identifier of your merchant account.' }),
    ),
    sdkData: t.Optional(
      t.String({
        description:
          'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
      }),
    ),
    store: t.Optional(
      t.String({
        description:
          'The unique identifier of the store that you want to process transactions for.',
      }),
    ),
  },
  { additionalProperties: false },
)
