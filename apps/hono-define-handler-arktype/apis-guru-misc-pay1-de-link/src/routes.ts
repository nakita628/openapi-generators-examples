import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressDataDtoSchema = type({
  'addressAddition?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('customer additional address line'),
  'city?': type('string')
    .and(/^[^\u0000\\!=<>?+;"*\d]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('customer city'),
  'company?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('customer company name'),
  'country?': type('string')
    .and(/[A-Z]{2}/)
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe('customer country code (2 letter ISO-3166 code)'),
  'firstName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('customer first name'),
  'lastName?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('customer last name'),
  'state?': type('string')
    .and(/[A-Z]{2}/)
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe('customer state code'),
  'street?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('customer street name'),
  'zip?': type('string')
    .and(/[0-9A-Za-z_.\-\/]{2,10}/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('customer postcode'),
})

export type AddressDataDto = typeof AddressDataDtoSchema.infer

export const CartItemDtoSchema = type({
  'deliveryDateEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('delivery period end date'),
  'deliveryDateStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('delivery date'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('item description'),
  number: type('string')
    .and(/[0-9A-Za-z(){} +\-_#\/:\[\]]{1,32}/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('item number'),
  price: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -1999999999n || ctx.mustBe('at least -1999999999'))
    .narrow((data, ctx) => data <= 1999999999n || ctx.mustBe('at most 1999999999'))
    .describe('gross price of single item'),
  quantity: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 999999n || ctx.mustBe('at most 999999'))
    .describe('total number of ordered items'),
  type: type("'goods' | 'shipment' | 'handling' | 'voucher'").describe('item type'),
  'vatRate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 9999n || ctx.mustBe('at most 9999'))
    .describe('vat rate (<100 in %, >=100 in bp)'),
})

export type CartItemDto = typeof CartItemDtoSchema.infer

export const InvoiceInformationDtoSchema = type({
  'invoiceId?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('id that should be put on the invoice'),
  'invoiceText?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('short text that should be put after the invoice'),
}).describe('relevant information for the invoice module')

export type InvoiceInformationDto = typeof InvoiceInformationDtoSchema.infer

export const LinkCreateRequestSchema = type({
  accountId: type('string')
    .and(/[0-9]+/)
    .describe('identifier for the subaccount'),
  'active?': type('boolean').describe('link activation status'),
  'backgroundImage?': type('string').describe('backgroundImage css property'),
  'billing?': AddressDataDtoSchema,
  currency: type
    .enumerated(
      'ALL',
      'DZD',
      'ARS',
      'AUD',
      'BSD',
      'BHD',
      'BDT',
      'AMD',
      'BBD',
      'BMD',
      'BTN',
      'BOB',
      'BWP',
      'BZD',
      'SBD',
      'BND',
      'MMK',
      'BIF',
      'KHR',
      'CAD',
      'CVE',
      'KYD',
      'LKR',
      'CLP',
      'CNY',
      'COP',
      'KMF',
      'CRC',
      'HRK',
      'CUP',
      'CZK',
      'DKK',
      'DOP',
      'SVC',
      'ETB',
      'ERN',
      'FKP',
      'FJD',
      'DJF',
      'GMD',
      'GIP',
      'GTQ',
      'GNF',
      'GYD',
      'HTG',
      'HNL',
      'HKD',
      'HUF',
      'ISK',
      'INR',
      'IDR',
      'IRR',
      'IQD',
      'ILS',
      'JMD',
      'JPY',
      'KZT',
      'JOD',
      'KES',
      'KPW',
      'KRW',
      'KWD',
      'KGS',
      'LAK',
      'LBP',
      'LSL',
      'LRD',
      'LYD',
      'MOP',
      'MWK',
      'MYR',
      'MVR',
      'MUR',
      'MXN',
      'MNT',
      'MDL',
      'MAD',
      'OMR',
      'NAD',
      'NPR',
      'ANG',
      'AWG',
      'VUV',
      'NZD',
      'NIO',
      'NGN',
      'NOK',
      'PKR',
      'PAB',
      'PGK',
      'PYG',
      'PEN',
      'PHP',
      'QAR',
      'RUB',
      'RWF',
      'SHP',
      'SAR',
      'SCR',
      'SLL',
      'SGD',
      'VND',
      'SOS',
      'ZAR',
      'SSP',
      'SZL',
      'SEK',
      'CHF',
      'SYP',
      'THB',
      'TOP',
      'TTD',
      'AED',
      'TND',
      'UGX',
      'MKD',
      'EGP',
      'GBP',
      'TZS',
      'USD',
      'UYU',
      'UZS',
      'WST',
      'YER',
      'TWD',
      'UYW',
      'VES',
      'MRU',
      'STN',
      'CUC',
      'ZWL',
      'BYN',
      'TMT',
      'GHS',
      'SDG',
      'UYI',
      'RSD',
      'MZN',
      'AZN',
      'RON',
      'CHE',
      'CHW',
      'TRY',
      'XAF',
      'XCD',
      'XOF',
      'XPF',
      'XBA',
      'XBB',
      'XBC',
      'XBD',
      'XAU',
      'XDR',
      'XAG',
      'XPT',
      'XTS',
      'XPD',
      'XUA',
      'ZMW',
      'SRD',
      'MGA',
      'COU',
      'AFN',
      'TJS',
      'AOA',
      'BGN',
      'CDF',
      'BAM',
      'EUR',
      'MXV',
      'UAH',
      'GEL',
      'BOV',
      'PLN',
      'BRL',
      'CLF',
      'XSU',
      'USN',
    )
    .describe('currency code'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('free format description of the payment'),
  'email?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe('email the invoice should be delivered to'),
  'errorUrl?': type('string').describe('final redirect after a final payment'),
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('link expiration date, the link will only be executable until end of that day'),
  'intent?': type("'authorization' | 'preauthorization'").describe(
    'designates the type of transaction that will be created',
  ),
  'invoiceInformation?': InvoiceInformationDtoSchema,
  'language?': type("'de_DE' | 'en_US'").describe('link ISO language code'),
  'logo?': type('string.url').describe('logo url'),
  merchantId: type('string')
    .and(/[0-9]+/)
    .describe('identifier for the merchant'),
  mode: type("'live' | 'test'").describe('execution mode'),
  'notifyUrl?': type('string').describe(
    'Url where the notification will be send after link was executed',
  ),
  'paymentMethods?': type(
    type(
      "'visa' | 'mastercard' | 'amex' | 'paypal' | 'sofort' | 'paydirekt' | 'postfinance-e' | 'postfinance-card' | 'bancontact' | 'przelewy24' | 'alipay' | 'ideal' | 'eps' | 'giropay' | 'sepa'",
    ).describe('available payment methods'),
  )
    .array()
    .describe('list of available payment methods'),
  portalId: type('string')
    .and(/[0-9]+/)
    .describe('identifier for the portal'),
  reference: type('string')
    .and(/[0-9a-zA-Z.\\-_\/]{1,20}/)
    .describe('payment reference number, has to be unique per merchant and mode'),
  'shipping?': AddressDataDtoSchema,
  shoppingCart: type(type(CartItemDtoSchema).array()).and(type('1 <= unknown[] <= 400')),
  'successUrl?': type('string').describe('final redirect after a successful payment'),
  'userId?': type('string')
    .and(/[0-9]+/)
    .describe('identifier for the user'),
}).describe('a link create request')

export type LinkCreateRequest = typeof LinkCreateRequestSchema.infer

export const LinkResponseSchema = type({
  'accountId?': type('string').describe('identifier for the subaccount'),
  'active?': type('boolean').describe('link activation status'),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1999999999n || ctx.mustBe('at most 1999999999'))
    .describe('total amount of all shopping cart items in lowest denomination'),
  'backgroundImage?': type('string').describe('backgroundImage css property'),
  'billing?': AddressDataDtoSchema,
  'created?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('created time in ISO 8601 format'),
  'currency?': type
    .enumerated(
      'ALL',
      'DZD',
      'ARS',
      'AUD',
      'BSD',
      'BHD',
      'BDT',
      'AMD',
      'BBD',
      'BMD',
      'BTN',
      'BOB',
      'BWP',
      'BZD',
      'SBD',
      'BND',
      'MMK',
      'BIF',
      'KHR',
      'CAD',
      'CVE',
      'KYD',
      'LKR',
      'CLP',
      'CNY',
      'COP',
      'KMF',
      'CRC',
      'HRK',
      'CUP',
      'CZK',
      'DKK',
      'DOP',
      'SVC',
      'ETB',
      'ERN',
      'FKP',
      'FJD',
      'DJF',
      'GMD',
      'GIP',
      'GTQ',
      'GNF',
      'GYD',
      'HTG',
      'HNL',
      'HKD',
      'HUF',
      'ISK',
      'INR',
      'IDR',
      'IRR',
      'IQD',
      'ILS',
      'JMD',
      'JPY',
      'KZT',
      'JOD',
      'KES',
      'KPW',
      'KRW',
      'KWD',
      'KGS',
      'LAK',
      'LBP',
      'LSL',
      'LRD',
      'LYD',
      'MOP',
      'MWK',
      'MYR',
      'MVR',
      'MUR',
      'MXN',
      'MNT',
      'MDL',
      'MAD',
      'OMR',
      'NAD',
      'NPR',
      'ANG',
      'AWG',
      'VUV',
      'NZD',
      'NIO',
      'NGN',
      'NOK',
      'PKR',
      'PAB',
      'PGK',
      'PYG',
      'PEN',
      'PHP',
      'QAR',
      'RUB',
      'RWF',
      'SHP',
      'SAR',
      'SCR',
      'SLL',
      'SGD',
      'VND',
      'SOS',
      'ZAR',
      'SSP',
      'SZL',
      'SEK',
      'CHF',
      'SYP',
      'THB',
      'TOP',
      'TTD',
      'AED',
      'TND',
      'UGX',
      'MKD',
      'EGP',
      'GBP',
      'TZS',
      'USD',
      'UYU',
      'UZS',
      'WST',
      'YER',
      'TWD',
      'UYW',
      'VES',
      'MRU',
      'STN',
      'CUC',
      'ZWL',
      'BYN',
      'TMT',
      'GHS',
      'SDG',
      'UYI',
      'RSD',
      'MZN',
      'AZN',
      'RON',
      'CHE',
      'CHW',
      'TRY',
      'XAF',
      'XCD',
      'XOF',
      'XPF',
      'XBA',
      'XBB',
      'XBC',
      'XBD',
      'XAU',
      'XDR',
      'XAG',
      'XPT',
      'XTS',
      'XPD',
      'XUA',
      'ZMW',
      'SRD',
      'MGA',
      'COU',
      'AFN',
      'TJS',
      'AOA',
      'BGN',
      'CDF',
      'BAM',
      'EUR',
      'MXV',
      'UAH',
      'GEL',
      'BOV',
      'PLN',
      'BRL',
      'CLF',
      'XSU',
      'USN',
    )
    .describe('currency code'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('free format description of the payment'),
  'email?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe('customer email for invoices or payment notification'),
  'errorUrl?': type('string').describe('final redirect after a failed payment'),
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('link expiration date, the link will only be executable until end of that day'),
  'hash?': type('string').describe('hash for the client API'),
  'id?': type('string')
    .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
    .describe('link id'),
  'intent?': type("'authorization' | 'preauthorization'").describe(
    'designates the type of transaction that will be created',
  ),
  'invoiceInformation?': InvoiceInformationDtoSchema,
  'language?': type("'de_DE' | 'en_US'").describe('link ISO language code'),
  'link?': type('string').describe('customer payment link'),
  'logo?': type('string.url').describe('logo url'),
  'merchantId?': type('string').describe('identifier for the merchant'),
  'mode?': type("'live' | 'test'").describe('execution mode'),
  'modified?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last modified time in ISO 8601 format'),
  'notifyUrl?': type('string').describe('notify url. If unset no notification will be send'),
  'paymentMethod?': type(
    "'visa' | 'mastercard' | 'amex' | 'paypal' | 'sofort' | 'paydirekt' | 'postfinance-e' | 'postfinance-card' | 'bancontact' | 'przelewy24' | 'alipay' | 'ideal' | 'eps' | 'giropay' | 'sepa'",
  ).describe('available payment methods'),
  'paymentMethods?': type(
    type(
      "'visa' | 'mastercard' | 'amex' | 'paypal' | 'sofort' | 'paydirekt' | 'postfinance-e' | 'postfinance-card' | 'bancontact' | 'przelewy24' | 'alipay' | 'ideal' | 'eps' | 'giropay' | 'sepa'",
    ).describe('available payment methods'),
  )
    .array()
    .describe('list of available payment methods'),
  'paymentProcess?': type('string').describe('identifier of the created payment process.'),
  'portalId?': type('string').describe('identifier for the portal'),
  'redirectUrl?': type('string').describe(
    'redirect url. empty if the payment process does not require a redirect.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('payment reference number, has to be unique per merchant and mode'),
  'shipping?': AddressDataDtoSchema,
  'shoppingCart?': type(CartItemDtoSchema).array(),
  'status?': type("'ready' | 'created' | 'executed' | 'expired' | 'deactivated'").describe(
    'link status',
  ),
  'successUrl?': type('string').describe('final redirect after a successful payment'),
  'userId?': type('string').describe('identifier of the created user.'),
})

export type LinkResponse = typeof LinkResponseSchema.infer

export const SortSchema = type({
  'empty?': 'boolean',
  'sorted?': 'boolean',
  'unsorted?': 'boolean',
})

export type Sort = typeof SortSchema.infer

export const PageableSchema = type({
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'paged?': 'boolean',
  'sort?': SortSchema,
  'unpaged?': 'boolean',
})

export type Pageable = typeof PageableSchema.infer

export const PageLinkResponseSchema = type({
  'content?': type(LinkResponseSchema).array(),
  'empty?': 'boolean',
  'first?': 'boolean',
  'last?': 'boolean',
  'number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'numberOfElements?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageable?': PageableSchema,
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sort?': SortSchema,
  'totalElements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PageLinkResponse = typeof PageLinkResponseSchema.infer

export const CreateAuthSecurityScheme = {
  description:
    'Base64 encoded (merchantId + accountId + portalId + mode + reference + totalAmount + currency) signed with Portalkey in HmacSHA256',
  scheme: 'payone-hmac-sha256',
  type: 'http',
}
export const GetMultipleAuthSecurityScheme = {
  description:
    'Base64 encoded (merchantId + accountId + portalId + mode) signed with Portalkey in HmacSHA256',
  scheme: 'payone-hmac-sha256',
  type: 'http',
}
export const GetSingleAuthSecurityScheme = {
  description: 'Base64 encoded linkId signed with Portalkey in HmacSHA256',
  scheme: 'payone-hmac-sha256',
  type: 'http',
}

export const getV1PaymentLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      merchantId: type('string').and(/[0-9]+/),
      accountId: type('string').and(/[0-9]+/),
      portalId: type('string').and(/[0-9]+/),
      mode: type('string').and(/live|test/),
    })['~standard'],
  },
  response: { '~standard': PageLinkResponseSchema['~standard'] },
})

export const postV1PaymentLinksHandler = defineHandler({
  json: { '~standard': LinkCreateRequestSchema['~standard'] },
  response: { '~standard': LinkResponseSchema['~standard'] },
})

export const getV1PaymentLinksLinkIdHandler = defineHandler({
  param: {
    '~standard': type({ linkId: type('string').and(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) })[
      '~standard'
    ],
  },
  response: { '~standard': LinkResponseSchema['~standard'] },
})

export const putV1PaymentLinksLinkIdHandler = defineHandler({
  param: {
    '~standard': type({ linkId: type('string').and(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) })[
      '~standard'
    ],
  },
  json: { '~standard': LinkCreateRequestSchema['~standard'] },
  response: { '~standard': LinkResponseSchema['~standard'] },
})
