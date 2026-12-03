import * as v from 'valibot'

export const ItemSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('The SKU ID.')),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The quantity of items of this specific SKU in the cart to be simulated.'),
      ),
      seller: v.pipe(
        v.string(),
        v.description(
          'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
        ),
      ),
    }),
    v.metadata({ examples: [{ id: '{{skuId}}', quantity: 1, seller: '1' }] }),
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const OrderFormSimulationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      country: v.string(),
      items: v.pipe(
        v.array(ItemSchema),
        v.description(
          'Array containing information about the SKUs inside the cart to be simulated.',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          country: '{{countryCode-ISO-3-digits}}',
          items: [{ id: '{{skuId}}', quantity: 1, seller: '1' }],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'OrderFormSimulationRequest' }),
)

export type OrderFormSimulationRequest = v.InferOutput<typeof OrderFormSimulationRequestSchema>

export const PaymentConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      allowInstallmentsMerge: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "By default (when `false`), on a multi-seller purchase is on the run, a simple intersection with installments options configured by every seller will be available. When `true`, this option allows a more complex but flexible installment option, since it considers max installments of every seller configuration, even if those don't match. Installment values ​​may not be equal in this case.",
          ),
        ),
      ),
      requiresAuthenticationForPreAuthorizedPaymentOption: v.pipe(
        v.boolean(),
        v.description('Determines whether pre-authorized payments require authentication'),
      ),
    }),
    v.description('Payment Configuration object'),
    v.metadata({
      examples: [
        {
          allowInstallmentsMerge: false,
          requiresAuthenticationForPreAuthorizedPaymentOption: false,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PaymentConfiguration' }),
)

export type PaymentConfiguration = v.InferOutput<typeof PaymentConfigurationSchema>

export const PriceChangeRequestSchema = v.pipe(
  v.pipe(
    v.object({
      price: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The new price of the item.'),
      ),
    }),
    v.metadata({ examples: [{ price: 10000 }] }),
  ),
  v.metadata({ ref: 'PriceChangeRequest' }),
)

export type PriceChangeRequest = v.InferOutput<typeof PriceChangeRequestSchema>

export const SetsinglecustomfieldvalueRequestSchema = v.pipe(
  v.object({
    value: v.pipe(v.string(), v.description('The value you want to set to the specified field.')),
  }),
  v.metadata({ ref: 'SetsinglecustomfieldvalueRequest' }),
)

export type SetsinglecustomfieldvalueRequest = v.InferOutput<
  typeof SetsinglecustomfieldvalueRequestSchema
>

export const UpdateorderFormconfigurationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      allowManualPrice: v.pipe(
        v.nullable(v.boolean()),
        v.description('Allows the editing of SKU prices right in the cart.'),
      ),
      allowMultipleDeliveries: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'On the same purchase, allows the selection of items from multiple delivery channels.',
        ),
      ),
      apps: v.pipe(
        v.nullable(
          v.array(
            v.partial(
              v.object({
                fields: v.pipe(
                  v.array(v.pipe(v.string(), v.metadata({ examples: ['birthdayField'] }))),
                  v.description('Array of fields available to the app.'),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('App ID.'),
                  v.metadata({ examples: ['birthdayApp'] }),
                ),
                major: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('App major version.'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
          ),
        ),
        v.description('Array of objects containing Apps configuration information.'),
      ),
      decimalDigitsPrecision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of price digits.'),
      ),
      maskFirstPurchaseData: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Allows, on a first purchase, masking client's data. It could be useful when a shared cart is used and the client doesn't want to share its data.",
          ),
        ),
      ),
      maxNumberOfWhiteLabelSellers: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Allows the input of a limit of white label sellers involved on the cart.'),
        ),
      ),
      minimumQuantityAccumulatedForItems: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minimum SKU quantity by cart.'),
      ),
      minimumValueAccumulated: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Minimum cart value.'),
      ),
      paymentConfiguration: PaymentConfigurationSchema,
      paymentSystemToCheckFirstInstallment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "If you want to apply a first installment discount to a particular payment system, set this field to that payment system's ID. Learn more: [Configuring a discount for orders prepaid in full](https://help.vtex.com/en/tutorial/configurar-desconto-de-preco-a-vista--7Lfcj9Wb5dpYfA2gKkACIt).",
          ),
          v.metadata({ examples: ['6'] }),
        ),
      ),
      recaptchaValidation: v.pipe(
        v.optional(v.string(), 'vtexCriteria'),
        v.description(
          'Configures reCAPTCHA validation for the account, defining in which situations the shopper will be prompted to validate a purchase with reCAPTCHA. Learn more about [reCAPTCHA validation for VTEX stores](https://help.vtex.com/tutorial/recaptcha-no-checkout--18Te3oDd7f4qcjKu9jhNzP)\n\r\n\rPossible values are:\n\r- `"never"`: no purchases are validated with reCAPTCHA.\n\r- `"always"`: every purchase is validated with reCAPTCHA.\n\r- `"vtexCriteria"`: only some purchases are validated with reCAPTCHA in order to minimize friction and improve shopping experience. VTEX’s algorithm determines which sessions are trustworthy and which should be validated with reCAPTCHA. This is the recommended option.',
        ),
      ),
      taxConfiguration: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              appId: v.pipe(v.string(), v.description('Custom data ID sent to the tax system.')),
              authorizationHeader: v.pipe(
                v.nullable(v.string()),
                v.description('Authorization header.'),
              ),
              url: v.pipe(v.nullable(v.string()), v.description('Endpoint URL.')),
            }),
          ),
        ),
        v.description('External tax service configuration.'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'UpdateorderFormconfigurationRequest' }),
)

export type UpdateorderFormconfigurationRequest = v.InferOutput<
  typeof UpdateorderFormconfigurationRequestSchema
>

export const WaitingTimeSchema = v.pipe(
  v.object({
    waitingTime: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
      ),
    ),
  }),
  v.metadata({ ref: 'WaitingTime' }),
)

export type WaitingTime = v.InferOutput<typeof WaitingTimeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
