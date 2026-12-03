import { t } from 'elysia'

export const ItemSchema = t.Object(
  {
    id: t.String({ description: 'The SKU ID.' }),
    quantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The quantity of items of this specific SKU in the cart to be simulated.',
    }),
    seller: t.String({
      description:
        'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
    }),
  },
  { example: { id: '{{skuId}}', quantity: 1, seller: '1' }, title: 'Item' },
)

export const OrderFormSimulationRequestSchema = t.Object(
  {
    country: t.String(),
    items: t.Array(ItemSchema, {
      description: 'Array containing information about the SKUs inside the cart to be simulated.',
    }),
  },
  {
    example: {
      country: '{{countryCode-ISO-3-digits}}',
      items: [{ id: '{{skuId}}', quantity: 1, seller: '1' }],
    },
  },
)

export const PaymentConfigurationSchema = t.Object(
  {
    allowInstallmentsMerge: t.Optional(
      t.Boolean({
        description:
          "By default (when `false`), on a multi-seller purchase is on the run, a simple intersection with installments options configured by every seller will be available. When `true`, this option allows a more complex but flexible installment option, since it considers max installments of every seller configuration, even if those don't match. Installment values ​​may not be equal in this case.",
      }),
    ),
    requiresAuthenticationForPreAuthorizedPaymentOption: t.Boolean({
      description: 'Determines whether pre-authorized payments require authentication',
    }),
  },
  {
    example: {
      allowInstallmentsMerge: false,
      requiresAuthenticationForPreAuthorizedPaymentOption: false,
    },
    title: 'PaymentConfiguration',
    description: 'Payment Configuration object',
  },
)

export const PriceChangeRequestSchema = t.Object(
  {
    price: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The new price of the item.',
    }),
  },
  { example: { price: 10000 } },
)

export const SetsinglecustomfieldvalueRequestSchema = t.Object({
  value: t.String({ description: 'The value you want to set to the specified field.' }),
})

export const UpdateorderFormconfigurationRequestSchema = t.Object(
  {
    allowManualPrice: t.Union([
      t.Boolean({ description: 'Allows the editing of SKU prices right in the cart.' }),
      t.Null(),
    ]),
    allowMultipleDeliveries: t.Union([
      t.Boolean({
        description:
          'On the same purchase, allows the selection of items from multiple delivery channels.',
      }),
      t.Null(),
    ]),
    apps: t.Union([
      t.Array(
        t.Object({
          fields: t.Optional(
            t.Array(t.String({ example: 'birthdayField' }), {
              description: 'Array of fields available to the app.',
            }),
          ),
          id: t.Optional(t.String({ example: 'birthdayApp', description: 'App ID.' })),
          major: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1, description: 'App major version.' }),
          ),
        }),
        { description: 'Array of objects containing Apps configuration information.' },
      ),
      t.Null(),
    ]),
    decimalDigitsPrecision: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of price digits.',
    }),
    maskFirstPurchaseData: t.Optional(
      t.Boolean({
        description:
          "Allows, on a first purchase, masking client's data. It could be useful when a shared cart is used and the client doesn't want to share its data.",
      }),
    ),
    maxNumberOfWhiteLabelSellers: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Allows the input of a limit of white label sellers involved on the cart.',
      }),
    ),
    minimumQuantityAccumulatedForItems: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Minimum SKU quantity by cart.',
    }),
    minimumValueAccumulated: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Minimum cart value.' }),
      t.Null(),
    ]),
    paymentConfiguration: PaymentConfigurationSchema,
    paymentSystemToCheckFirstInstallment: t.Optional(
      t.String({
        example: '6',
        description:
          "If you want to apply a first installment discount to a particular payment system, set this field to that payment system's ID. Learn more: [Configuring a discount for orders prepaid in full](https://help.vtex.com/en/tutorial/configurar-desconto-de-preco-a-vista--7Lfcj9Wb5dpYfA2gKkACIt).",
      }),
    ),
    recaptchaValidation: t.Optional(
      t.String({
        description:
          'Configures reCAPTCHA validation for the account, defining in which situations the shopper will be prompted to validate a purchase with reCAPTCHA. Learn more about [reCAPTCHA validation for VTEX stores](https://help.vtex.com/tutorial/recaptcha-no-checkout--18Te3oDd7f4qcjKu9jhNzP)\n\r\n\rPossible values are:\n\r- `"never"`: no purchases are validated with reCAPTCHA.\n\r- `"always"`: every purchase is validated with reCAPTCHA.\n\r- `"vtexCriteria"`: only some purchases are validated with reCAPTCHA in order to minimize friction and improve shopping experience. VTEX’s algorithm determines which sessions are trustworthy and which should be validated with reCAPTCHA. This is the recommended option.',
        default: 'vtexCriteria',
      }),
    ),
    taxConfiguration: t.Union([
      t.Object(
        {
          appId: t.Optional(t.String({ description: 'Custom data ID sent to the tax system.' })),
          authorizationHeader: t.Optional(
            t.Union([t.String({ description: 'Authorization header.' }), t.Null()]),
          ),
          url: t.Optional(t.Union([t.String({ description: 'Endpoint URL.' }), t.Null()])),
        },
        { description: 'External tax service configuration.' },
      ),
      t.Null(),
    ]),
  },
  {
    example: {
      allowManualPrice: null,
      allowMultipleDeliveries: null,
      apps: null,
      decimalDigitsPrecision: 2,
      minimumQuantityAccumulatedForItems: 1,
      minimumValueAccumulated: null,
      paymentConfiguration: { requiresAuthenticationForPreAuthorizedPaymentOption: false },
      taxConfiguration: null,
    },
  },
)

export const WaitingTimeSchema = t.Object({
  waitingTime: t.Integer({
    maximum: 9007199254740991,
    description:
      'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
  }),
})
