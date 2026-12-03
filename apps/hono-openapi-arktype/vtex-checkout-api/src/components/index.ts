import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ItemSchema = type({
  id: type('string').describe('The SKU ID.'),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The quantity of items of this specific SKU in the cart to be simulated.',
  ),
  seller: type('string').describe(
    'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
  ),
}).configure({ ref: 'Item' })

export type Item = typeof ItemSchema.infer

export const OrderFormSimulationRequestSchema = type({
  country: 'string',
  items: type(ItemSchema)
    .array()
    .describe('Array containing information about the SKUs inside the cart to be simulated.'),
}).configure({ ref: 'OrderFormSimulationRequest' })

export type OrderFormSimulationRequest = typeof OrderFormSimulationRequestSchema.infer

export const PaymentConfigurationSchema = type({
  'allowInstallmentsMerge?': type('boolean').describe(
    "By default (when `false`), on a multi-seller purchase is on the run, a simple intersection with installments options configured by every seller will be available. When `true`, this option allows a more complex but flexible installment option, since it considers max installments of every seller configuration, even if those don't match. Installment values ​​may not be equal in this case.",
  ),
  requiresAuthenticationForPreAuthorizedPaymentOption: type('boolean').describe(
    'Determines whether pre-authorized payments require authentication',
  ),
})
  .describe('Payment Configuration object')
  .configure({ ref: 'PaymentConfiguration' })

export type PaymentConfiguration = typeof PaymentConfigurationSchema.infer

export const PriceChangeRequestSchema = type({
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The new price of the item.',
  ),
}).configure({ ref: 'PriceChangeRequest' })

export type PriceChangeRequest = typeof PriceChangeRequestSchema.infer

export const SetsinglecustomfieldvalueRequestSchema = type({
  value: type('string').describe('The value you want to set to the specified field.'),
}).configure({ ref: 'SetsinglecustomfieldvalueRequest' })

export type SetsinglecustomfieldvalueRequest = typeof SetsinglecustomfieldvalueRequestSchema.infer

export const UpdateorderFormconfigurationRequestSchema = type({
  allowManualPrice: type('boolean | null').describe(
    'Allows the editing of SKU prices right in the cart.',
  ),
  allowMultipleDeliveries: type('boolean | null').describe(
    'On the same purchase, allows the selection of items from multiple delivery channels.',
  ),
  apps: type(
    type(
      type({
        'fields?': type('string[]').describe('Array of fields available to the app.'),
        'id?': type('string').describe('App ID.'),
        'major?': type('number.integer').describe('App major version.'),
      }),
    ).array(),
  )
    .or('null')
    .describe('Array of objects containing Apps configuration information.'),
  decimalDigitsPrecision: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of price digits.'),
  'maskFirstPurchaseData?': type('boolean').describe(
    "Allows, on a first purchase, masking client's data. It could be useful when a shared cart is used and the client doesn't want to share its data.",
  ),
  'maxNumberOfWhiteLabelSellers?': type('number.integer').describe(
    'Allows the input of a limit of white label sellers involved on the cart.',
  ),
  minimumQuantityAccumulatedForItems: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Minimum SKU quantity by cart.'),
  minimumValueAccumulated: type('number.integer | null').describe('Minimum cart value.'),
  paymentConfiguration: PaymentConfigurationSchema,
  'paymentSystemToCheckFirstInstallment?': type('string').describe(
    "If you want to apply a first installment discount to a particular payment system, set this field to that payment system's ID. Learn more: [Configuring a discount for orders prepaid in full](https://help.vtex.com/en/tutorial/configurar-desconto-de-preco-a-vista--7Lfcj9Wb5dpYfA2gKkACIt).",
  ),
  'recaptchaValidation?': type('string').describe(
    'Configures reCAPTCHA validation for the account, defining in which situations the shopper will be prompted to validate a purchase with reCAPTCHA. Learn more about [reCAPTCHA validation for VTEX stores](https://help.vtex.com/tutorial/recaptcha-no-checkout--18Te3oDd7f4qcjKu9jhNzP)\n\r\n\rPossible values are:\n\r- `"never"`: no purchases are validated with reCAPTCHA.\n\r- `"always"`: every purchase is validated with reCAPTCHA.\n\r- `"vtexCriteria"`: only some purchases are validated with reCAPTCHA in order to minimize friction and improve shopping experience. VTEX’s algorithm determines which sessions are trustworthy and which should be validated with reCAPTCHA. This is the recommended option.',
  ),
  taxConfiguration: type(
    type({
      'appId?': type('string').describe('Custom data ID sent to the tax system.'),
      'authorizationHeader?': type('string | null').describe('Authorization header.'),
      'url?': type('string | null').describe('Endpoint URL.'),
    }),
  )
    .or('null')
    .describe('External tax service configuration.'),
}).configure({ ref: 'UpdateorderFormconfigurationRequest' })

export type UpdateorderFormconfigurationRequest =
  typeof UpdateorderFormconfigurationRequestSchema.infer

export const WaitingTimeSchema = type({
  waitingTime: type('number.integer').describe(
    'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
  ),
}).configure({ ref: 'WaitingTime' })

export type WaitingTime = typeof WaitingTimeSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
