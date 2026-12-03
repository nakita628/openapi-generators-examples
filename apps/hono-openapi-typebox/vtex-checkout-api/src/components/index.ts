import { Type, type Static } from 'typebox'

export const ItemSchema = Type.Object(
  {
    id: Type.String({ description: 'The SKU ID.' }),
    quantity: Type.Integer({
      description: 'The quantity of items of this specific SKU in the cart to be simulated.',
    }),
    seller: Type.String({
      description:
        'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
    }),
  },
  { ref: 'Item', examples: [{ id: '{{skuId}}', quantity: 1, seller: '1' }] },
)

export type Item = Static<typeof ItemSchema>

export const OrderFormSimulationRequestSchema = Type.Object(
  {
    country: Type.String(),
    items: Type.Array(ItemSchema, {
      description: 'Array containing information about the SKUs inside the cart to be simulated.',
    }),
  },
  {
    ref: 'OrderFormSimulationRequest',
    examples: [
      {
        country: '{{countryCode-ISO-3-digits}}',
        items: [{ id: '{{skuId}}', quantity: 1, seller: '1' }],
      },
    ],
  },
)

export type OrderFormSimulationRequest = Static<typeof OrderFormSimulationRequestSchema>

export const PaymentConfigurationSchema = Type.Object(
  {
    allowInstallmentsMerge: Type.Optional(
      Type.Boolean({
        description:
          "By default (when `false`), on a multi-seller purchase is on the run, a simple intersection with installments options configured by every seller will be available. When `true`, this option allows a more complex but flexible installment option, since it considers max installments of every seller configuration, even if those don't match. Installment values ​​may not be equal in this case.",
      }),
    ),
    requiresAuthenticationForPreAuthorizedPaymentOption: Type.Boolean({
      description: 'Determines whether pre-authorized payments require authentication',
    }),
  },
  {
    ref: 'PaymentConfiguration',
    description: 'Payment Configuration object',
    examples: [
      { allowInstallmentsMerge: false, requiresAuthenticationForPreAuthorizedPaymentOption: false },
    ],
  },
)

export type PaymentConfiguration = Static<typeof PaymentConfigurationSchema>

export const PriceChangeRequestSchema = Type.Object(
  { price: Type.Integer({ description: 'The new price of the item.' }) },
  { ref: 'PriceChangeRequest', examples: [{ price: 10000 }] },
)

export type PriceChangeRequest = Static<typeof PriceChangeRequestSchema>

export const SetsinglecustomfieldvalueRequestSchema = Type.Object(
  { value: Type.String({ description: 'The value you want to set to the specified field.' }) },
  { ref: 'SetsinglecustomfieldvalueRequest' },
)

export type SetsinglecustomfieldvalueRequest = Static<typeof SetsinglecustomfieldvalueRequestSchema>

export const UpdateorderFormconfigurationRequestSchema = Type.Object(
  {
    allowManualPrice: Type.Union([
      Type.Boolean({ description: 'Allows the editing of SKU prices right in the cart.' }),
      Type.Null(),
    ]),
    allowMultipleDeliveries: Type.Union([
      Type.Boolean({
        description:
          'On the same purchase, allows the selection of items from multiple delivery channels.',
      }),
      Type.Null(),
    ]),
    apps: Type.Union([
      Type.Array(
        Type.Object({
          fields: Type.Optional(
            Type.Array(Type.String({ examples: ['birthdayField'] }), {
              description: 'Array of fields available to the app.',
            }),
          ),
          id: Type.Optional(Type.String({ description: 'App ID.', examples: ['birthdayApp'] })),
          major: Type.Optional(Type.Integer({ description: 'App major version.', examples: [1] })),
        }),
        { description: 'Array of objects containing Apps configuration information.' },
      ),
      Type.Null(),
    ]),
    decimalDigitsPrecision: Type.Integer({ description: 'Number of price digits.' }),
    maskFirstPurchaseData: Type.Optional(
      Type.Boolean({
        description:
          "Allows, on a first purchase, masking client's data. It could be useful when a shared cart is used and the client doesn't want to share its data.",
      }),
    ),
    maxNumberOfWhiteLabelSellers: Type.Optional(
      Type.Integer({
        description: 'Allows the input of a limit of white label sellers involved on the cart.',
      }),
    ),
    minimumQuantityAccumulatedForItems: Type.Integer({
      description: 'Minimum SKU quantity by cart.',
    }),
    minimumValueAccumulated: Type.Union([
      Type.Integer({ description: 'Minimum cart value.' }),
      Type.Null(),
    ]),
    paymentConfiguration: PaymentConfigurationSchema,
    paymentSystemToCheckFirstInstallment: Type.Optional(
      Type.String({
        description:
          "If you want to apply a first installment discount to a particular payment system, set this field to that payment system's ID. Learn more: [Configuring a discount for orders prepaid in full](https://help.vtex.com/en/tutorial/configurar-desconto-de-preco-a-vista--7Lfcj9Wb5dpYfA2gKkACIt).",
        examples: ['6'],
      }),
    ),
    recaptchaValidation: Type.Optional(
      Type.String({
        description:
          'Configures reCAPTCHA validation for the account, defining in which situations the shopper will be prompted to validate a purchase with reCAPTCHA. Learn more about [reCAPTCHA validation for VTEX stores](https://help.vtex.com/tutorial/recaptcha-no-checkout--18Te3oDd7f4qcjKu9jhNzP)\n\r\n\rPossible values are:\n\r- `"never"`: no purchases are validated with reCAPTCHA.\n\r- `"always"`: every purchase is validated with reCAPTCHA.\n\r- `"vtexCriteria"`: only some purchases are validated with reCAPTCHA in order to minimize friction and improve shopping experience. VTEX’s algorithm determines which sessions are trustworthy and which should be validated with reCAPTCHA. This is the recommended option.',
        default: 'vtexCriteria',
      }),
    ),
    taxConfiguration: Type.Union([
      Type.Object(
        {
          appId: Type.Optional(
            Type.String({ description: 'Custom data ID sent to the tax system.' }),
          ),
          authorizationHeader: Type.Optional(
            Type.Union([Type.String({ description: 'Authorization header.' }), Type.Null()]),
          ),
          url: Type.Optional(
            Type.Union([Type.String({ description: 'Endpoint URL.' }), Type.Null()]),
          ),
        },
        { description: 'External tax service configuration.' },
      ),
      Type.Null(),
    ]),
  },
  {
    ref: 'UpdateorderFormconfigurationRequest',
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
  },
)

export type UpdateorderFormconfigurationRequest = Static<
  typeof UpdateorderFormconfigurationRequestSchema
>

export const WaitingTimeSchema = Type.Object(
  {
    waitingTime: Type.Integer({
      description:
        'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
    }),
  },
  { ref: 'WaitingTime' },
)

export type WaitingTime = Static<typeof WaitingTimeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
