import { t } from 'elysia'

export const ForwardApiNotificationDataSchema = t.Object(
  {
    amountCurrency: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    amountValue: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    eventDateTime: t.Date({ description: 'The transaction date and time.' }),
    externalNetworkTxReferenceFound: t.Optional(
      t.Boolean({
        description:
          'Indicates if the `networkTxReferencePaths` matched a reference in the third-party response.',
      }),
    ),
    externalNetworkTxReferenceRequested: t.Optional(
      t.Boolean({
        description: 'Indicates if a `networkTxReferencePaths` value was provided in the request.',
      }),
    ),
    externalPartyResponseBody: t.Optional(
      t.String({ description: 'The raw response body returned by the third-party service.' }),
    ),
    externalPsp: t.String({
      description: 'The third-party service that processed the payment request.',
    }),
    externalPspTransactionStatus: t.Optional(
      t.String({ description: 'The transaction status returned by the third-party service.' }),
    ),
    externalTransactionLinkIdFound: t.Optional(
      t.Boolean({
        description:
          'Indicates if the `transactionLinkIdPaths` matched a reference in the third-party response.',
      }),
    ),
    externalTransactionLinkIdRequested: t.Optional(
      t.Boolean({
        description: 'Indicates if a `transactionLinkIdPaths` value was provided in the request.',
      }),
    ),
    merchantAccountCode: t.String({
      description: 'The merchant account that is used to process the payment.',
    }),
    merchantCountryCode: t.String({ description: 'The country of the merchant account.' }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    pspReference: t.String({
      description:
        "Adyen's 16-character reference associated with the request. This value is globally unique, so you can use it as the reference when you communicate with us about this request.",
    }),
    scheme: t.String({
      description: 'The card network used for the transaction. For example, **visa** or **mc**.',
    }),
    shopperReference: t.String({
      description:
        'Your reference to uniquely identify this shopper, for example user ID or account ID.',
    }),
    storedPaymentMethodId: t.String({ description: 'The unique identifier of the token.' }),
  },
  { additionalProperties: false },
)

export const ForwardApiNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({ description: 'The date and time when the webhook was created.' }),
    data: t.Optional(ForwardApiNotificationDataSchema),
    environment: t.Optional(
      t.String({
        description:
          'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
      }),
    ),
    type: t.String({ description: 'The type of notification.' }),
    version: t.Optional(t.String({ description: 'The version of this webhook type.' })),
  },
  { additionalProperties: false },
)

export const ForwardApiNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)
