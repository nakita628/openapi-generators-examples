import { Effect, Schema } from 'effect'

export const ItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The SKU ID.' }),
  quantity: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The quantity of items of this specific SKU in the cart to be simulated.',
  }),
  seller: Schema.String.annotate({
    description:
      'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
  }),
})
  .annotate({ jsonSchemaExamples: [{ id: '{{skuId}}', quantity: 1, seller: '1' }] })
  .annotate({ identifier: 'Item' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const OrderFormSimulationRequestSchema = Schema.Struct({
  country: Schema.String,
  items: Schema.Array(ItemSchema).annotate({
    description: 'Array containing information about the SKUs inside the cart to be simulated.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        country: '{{countryCode-ISO-3-digits}}',
        items: [{ id: '{{skuId}}', quantity: 1, seller: '1' }],
      },
    ],
  })
  .annotate({ identifier: 'OrderFormSimulationRequest' })

export type OrderFormSimulationRequest = Schema.Schema.Type<typeof OrderFormSimulationRequestSchema>

export const PaymentConfigurationSchema = Schema.Struct({
  allowInstallmentsMerge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "By default (when `false`), on a multi-seller purchase is on the run, a simple intersection with installments options configured by every seller will be available. When `true`, this option allows a more complex but flexible installment option, since it considers max installments of every seller configuration, even if those don't match. Installment values ​​may not be equal in this case.",
    }),
  ),
  requiresAuthenticationForPreAuthorizedPaymentOption: Schema.Boolean.annotate({
    description: 'Determines whether pre-authorized payments require authentication',
  }),
})
  .annotate({
    description: 'Payment Configuration object',
    jsonSchemaExamples: [
      { allowInstallmentsMerge: false, requiresAuthenticationForPreAuthorizedPaymentOption: false },
    ],
  })
  .annotate({ identifier: 'PaymentConfiguration' })

export type PaymentConfiguration = Schema.Schema.Type<typeof PaymentConfigurationSchema>

export const PriceChangeRequestSchema = Schema.Struct({
  price: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The new price of the item.',
  }),
})
  .annotate({ jsonSchemaExamples: [{ price: 10000 }] })
  .annotate({ identifier: 'PriceChangeRequest' })

export type PriceChangeRequest = Schema.Schema.Type<typeof PriceChangeRequestSchema>

export const SetsinglecustomfieldvalueRequestSchema = Schema.Struct({
  value: Schema.String.annotate({
    description: 'The value you want to set to the specified field.',
  }),
}).annotate({ identifier: 'SetsinglecustomfieldvalueRequest' })

export type SetsinglecustomfieldvalueRequest = Schema.Schema.Type<
  typeof SetsinglecustomfieldvalueRequestSchema
>

export const UpdateorderFormconfigurationRequestSchema = Schema.Struct({
  allowManualPrice: Schema.NullOr(Schema.Boolean).annotate({
    description: 'Allows the editing of SKU prices right in the cart.',
  }),
  allowMultipleDeliveries: Schema.NullOr(Schema.Boolean).annotate({
    description:
      'On the same purchase, allows the selection of items from multiple delivery channels.',
  }),
  apps: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        fields: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['birthdayField'] })).annotate({
            description: 'Array of fields available to the app.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'App ID.', jsonSchemaExamples: ['birthdayApp'] }),
        ),
        major: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'App major version.',
            jsonSchemaExamples: [1],
          }),
        ),
      }),
    ),
  ).annotate({ description: 'Array of objects containing Apps configuration information.' }),
  decimalDigitsPrecision: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of price digits.',
  }),
  maskFirstPurchaseData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Allows, on a first purchase, masking client's data. It could be useful when a shared cart is used and the client doesn't want to share its data.",
    }),
  ),
  maxNumberOfWhiteLabelSellers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Allows the input of a limit of white label sellers involved on the cart.',
    }),
  ),
  minimumQuantityAccumulatedForItems: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Minimum SKU quantity by cart.',
  }),
  minimumValueAccumulated: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Minimum cart value.',
  }),
  paymentConfiguration: PaymentConfigurationSchema,
  paymentSystemToCheckFirstInstallment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you want to apply a first installment discount to a particular payment system, set this field to that payment system's ID. Learn more: [Configuring a discount for orders prepaid in full](https://help.vtex.com/en/tutorial/configurar-desconto-de-preco-a-vista--7Lfcj9Wb5dpYfA2gKkACIt).",
      jsonSchemaExamples: ['6'],
    }),
  ),
  recaptchaValidation: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('vtexCriteria')),
  ).annotate({
    description:
      'Configures reCAPTCHA validation for the account, defining in which situations the shopper will be prompted to validate a purchase with reCAPTCHA. Learn more about [reCAPTCHA validation for VTEX stores](https://help.vtex.com/tutorial/recaptcha-no-checkout--18Te3oDd7f4qcjKu9jhNzP)\n\r\n\rPossible values are:\n\r- `"never"`: no purchases are validated with reCAPTCHA.\n\r- `"always"`: every purchase is validated with reCAPTCHA.\n\r- `"vtexCriteria"`: only some purchases are validated with reCAPTCHA in order to minimize friction and improve shopping experience. VTEX’s algorithm determines which sessions are trustworthy and which should be validated with reCAPTCHA. This is the recommended option.',
  }),
  taxConfiguration: Schema.NullOr(
    Schema.Struct({
      appId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Custom data ID sent to the tax system.' }),
      ),
      authorizationHeader: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Authorization header.' }),
      ),
      url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Endpoint URL.' }),
      ),
    }),
  ).annotate({ description: 'External tax service configuration.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        allowManualPrice: null,
        allowMultipleDeliveries: null,
        apps: null,
        decimalDigitsPrecision: 2,
        minimumQuantityAccumulatedForItems: 1,
        minimumValueAccumulated: null,
        paymentConfiguration: { requiresAuthenticationForPreAuthorizedPaymentOption: false },
        taxConfiguration: null,
      },
    ],
  })
  .annotate({ identifier: 'UpdateorderFormconfigurationRequest' })

export type UpdateorderFormconfigurationRequest = Schema.Schema.Type<
  typeof UpdateorderFormconfigurationRequestSchema
>

export const WaitingTimeSchema = Schema.Struct({
  waitingTime: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
  }),
}).annotate({ identifier: 'WaitingTime' })

export type WaitingTime = Schema.Schema.Type<typeof WaitingTimeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
