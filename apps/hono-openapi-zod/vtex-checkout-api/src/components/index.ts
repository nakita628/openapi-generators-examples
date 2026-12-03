import * as z from 'zod'

export const ItemSchema = z
  .object({
    id: z.string().meta({ description: 'The SKU ID.' }),
    quantity: z
      .int32()
      .meta({
        description: 'The quantity of items of this specific SKU in the cart to be simulated.',
      }),
    seller: z
      .string()
      .meta({
        description:
          'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
      }),
  })
  .meta({ examples: [{ id: '{{skuId}}', quantity: 1, seller: '1' }] })
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const OrderFormSimulationRequestSchema = z
  .object({
    country: z.string(),
    items: z
      .array(ItemSchema)
      .meta({
        description: 'Array containing information about the SKUs inside the cart to be simulated.',
      }),
  })
  .meta({
    examples: [
      {
        country: '{{countryCode-ISO-3-digits}}',
        items: [{ id: '{{skuId}}', quantity: 1, seller: '1' }],
      },
    ],
  })
  .meta({ ref: 'OrderFormSimulationRequest' })

export type OrderFormSimulationRequest = z.infer<typeof OrderFormSimulationRequestSchema>

export const PaymentConfigurationSchema = z
  .object({
    allowInstallmentsMerge: z
      .boolean()
      .meta({
        description:
          "By default (when `false`), on a multi-seller purchase is on the run, a simple intersection with installments options configured by every seller will be available. When `true`, this option allows a more complex but flexible installment option, since it considers max installments of every seller configuration, even if those don't match. Installment values ​​may not be equal in this case.",
      })
      .exactOptional(),
    requiresAuthenticationForPreAuthorizedPaymentOption: z
      .boolean()
      .meta({ description: 'Determines whether pre-authorized payments require authentication' }),
  })
  .meta({
    description: 'Payment Configuration object',
    examples: [
      { allowInstallmentsMerge: false, requiresAuthenticationForPreAuthorizedPaymentOption: false },
    ],
  })
  .meta({ ref: 'PaymentConfiguration' })

export type PaymentConfiguration = z.infer<typeof PaymentConfigurationSchema>

export const PriceChangeRequestSchema = z
  .object({ price: z.int32().meta({ description: 'The new price of the item.' }) })
  .meta({ examples: [{ price: 10000 }] })
  .meta({ ref: 'PriceChangeRequest' })

export type PriceChangeRequest = z.infer<typeof PriceChangeRequestSchema>

export const SetsinglecustomfieldvalueRequestSchema = z
  .object({
    value: z.string().meta({ description: 'The value you want to set to the specified field.' }),
  })
  .meta({ ref: 'SetsinglecustomfieldvalueRequest' })

export type SetsinglecustomfieldvalueRequest = z.infer<
  typeof SetsinglecustomfieldvalueRequestSchema
>

export const UpdateorderFormconfigurationRequestSchema = z
  .object({
    allowManualPrice: z
      .boolean()
      .nullable()
      .meta({ description: 'Allows the editing of SKU prices right in the cart.' }),
    allowMultipleDeliveries: z
      .boolean()
      .nullable()
      .meta({
        description:
          'On the same purchase, allows the selection of items from multiple delivery channels.',
      }),
    apps: z
      .array(
        z.object({
          fields: z
            .array(z.string().meta({ examples: ['birthdayField'] }))
            .meta({ description: 'Array of fields available to the app.' })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'App ID.', examples: ['birthdayApp'] })
            .exactOptional(),
          major: z
            .int()
            .meta({ description: 'App major version.', examples: [1] })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({ description: 'Array of objects containing Apps configuration information.' }),
    decimalDigitsPrecision: z.int32().meta({ description: 'Number of price digits.' }),
    maskFirstPurchaseData: z
      .boolean()
      .meta({
        description:
          "Allows, on a first purchase, masking client's data. It could be useful when a shared cart is used and the client doesn't want to share its data.",
      })
      .exactOptional(),
    maxNumberOfWhiteLabelSellers: z
      .int()
      .meta({
        description: 'Allows the input of a limit of white label sellers involved on the cart.',
      })
      .exactOptional(),
    minimumQuantityAccumulatedForItems: z
      .int32()
      .meta({ description: 'Minimum SKU quantity by cart.' }),
    minimumValueAccumulated: z.int().nullable().meta({ description: 'Minimum cart value.' }),
    paymentConfiguration: PaymentConfigurationSchema,
    paymentSystemToCheckFirstInstallment: z
      .string()
      .meta({
        description:
          "If you want to apply a first installment discount to a particular payment system, set this field to that payment system's ID. Learn more: [Configuring a discount for orders prepaid in full](https://help.vtex.com/en/tutorial/configurar-desconto-de-preco-a-vista--7Lfcj9Wb5dpYfA2gKkACIt).",
        examples: ['6'],
      })
      .exactOptional(),
    recaptchaValidation: z
      .string()
      .default('vtexCriteria')
      .meta({
        description:
          'Configures reCAPTCHA validation for the account, defining in which situations the shopper will be prompted to validate a purchase with reCAPTCHA. Learn more about [reCAPTCHA validation for VTEX stores](https://help.vtex.com/tutorial/recaptcha-no-checkout--18Te3oDd7f4qcjKu9jhNzP)\n\r\n\rPossible values are:\n\r- `"never"`: no purchases are validated with reCAPTCHA.\n\r- `"always"`: every purchase is validated with reCAPTCHA.\n\r- `"vtexCriteria"`: only some purchases are validated with reCAPTCHA in order to minimize friction and improve shopping experience. VTEX’s algorithm determines which sessions are trustworthy and which should be validated with reCAPTCHA. This is the recommended option.',
      })
      .exactOptional(),
    taxConfiguration: z
      .object({
        appId: z
          .string()
          .meta({ description: 'Custom data ID sent to the tax system.' })
          .exactOptional(),
        authorizationHeader: z
          .string()
          .nullable()
          .meta({ description: 'Authorization header.' })
          .exactOptional(),
        url: z.string().nullable().meta({ description: 'Endpoint URL.' }).exactOptional(),
      })
      .nullable()
      .meta({ description: 'External tax service configuration.' }),
  })
  .meta({
    examples: [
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
  .meta({ ref: 'UpdateorderFormconfigurationRequest' })

export type UpdateorderFormconfigurationRequest = z.infer<
  typeof UpdateorderFormconfigurationRequestSchema
>

export const WaitingTimeSchema = z
  .object({
    waitingTime: z
      .int()
      .meta({
        description:
          'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
      }),
  })
  .meta({ ref: 'WaitingTime' })

export type WaitingTime = z.infer<typeof WaitingTimeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
