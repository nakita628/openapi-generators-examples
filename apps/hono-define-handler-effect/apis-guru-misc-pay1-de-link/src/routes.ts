import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddressDataDtoSchema = Schema.Struct({
  addressAddition: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'customer additional address line',
      jsonSchemaExamples: ['7th floor'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[^\u0000\\!=<>?+;"*\d]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'customer city', jsonSchemaExamples: ['Kiel'] }),
  ),
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'customer company name', jsonSchemaExamples: ['PAYONE GmbH'] }),
  ),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-Z]{2}/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description: 'customer country code (2 letter ISO-3166 code)',
      jsonSchemaExamples: ['DE'],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'customer first name', jsonSchemaExamples: ['John'] }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'customer last name', jsonSchemaExamples: ['Doe'] }),
  ),
  state: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[A-Z]{2}/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({ description: 'customer state code' }),
  ),
  street: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'customer street name', jsonSchemaExamples: ['Fraunhoferstr. 2-4'] }),
  ),
  zip: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[0-9A-Za-z_.\-\/]{2,10}/),
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'customer postcode', jsonSchemaExamples: ['24118'] }),
  ),
})

export type AddressDataDto = Schema.Schema.Type<typeof AddressDataDtoSchema>

export const CartItemDtoSchema = Schema.Struct({
  deliveryDateEnd: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'delivery period end date', jsonSchemaExamples: ['2021-01-01'] }),
  ),
  deliveryDateStart: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'delivery date', jsonSchemaExamples: ['2021-01-01'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'item description', jsonSchemaExamples: ['Potatoes'] }),
  ),
  number: Schema.String.check(
    Schema.isPattern(/[0-9A-Za-z(){} +\-_#\/:\[\]]{1,32}/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({ description: 'item number', jsonSchemaExamples: ['73883HFJ'] }),
  price: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(-1999999999n),
      Schema.isLessThanOrEqualToBigInt(1999999999n),
    )
    .annotate({ description: 'gross price of single item', jsonSchemaExamples: [1999] }),
  quantity: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(999999n),
    )
    .annotate({ description: 'total number of ordered items', jsonSchemaExamples: [1] }),
  type: Schema.Literals(['goods', 'shipment', 'handling', 'voucher']).annotate({
    description: 'item type',
    jsonSchemaExamples: ['goods'],
  }),
  vatRate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(9999n),
      )
      .annotate({ description: 'vat rate (<100 in %, >=100 in bp)', jsonSchemaExamples: [20] }),
  ),
})

export type CartItemDto = Schema.Schema.Type<typeof CartItemDtoSchema>

export const InvoiceInformationDtoSchema = Schema.Struct({
  invoiceId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'id that should be put on the invoice' }),
  ),
  invoiceText: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'short text that should be put after the invoice' }),
  ),
}).annotate({ description: 'relevant information for the invoice module' })

export type InvoiceInformationDto = Schema.Schema.Type<typeof InvoiceInformationDtoSchema>

export const LinkCreateRequestSchema = Schema.Struct({
  accountId: Schema.String.check(Schema.isPattern(/[0-9]+/)).annotate({
    description: 'identifier for the subaccount',
    jsonSchemaExamples: ['12345'],
  }),
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'link activation status',
    jsonSchemaExamples: [true],
  }),
  backgroundImage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'backgroundImage css property',
      jsonSchemaExamples: ['linear-gradient(to bottom right, #ffffff, #3295d6)'],
    }),
  ),
  billing: Schema.optionalKey(AddressDataDtoSchema),
  currency: Schema.Literals([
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
  ]).annotate({ description: 'currency code', jsonSchemaExamples: ['EUR'] }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'free format description of the payment',
      jsonSchemaExamples: ['This payment is awesome!!'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ).annotate({ description: 'email the invoice should be delivered to' }),
  ),
  errorUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'final redirect after a final payment' }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'link expiration date, the link will only be executable until end of that day',
      jsonSchemaExamples: ['2020-02-20'],
    }),
  ),
  intent: Schema.Literals(['authorization', 'preauthorization'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('authorization')))
    .annotate({ description: 'designates the type of transaction that will be created' }),
  invoiceInformation: Schema.optionalKey(InvoiceInformationDtoSchema),
  language: Schema.optionalKey(
    Schema.Literals(['de_DE', 'en_US']).annotate({
      description: 'link ISO language code',
      jsonSchemaExamples: ['en_US'],
    }),
  ),
  logo: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'logo url',
      jsonSchemaExamples: [
        'https://www.payone.com/wp-content/uploads/2018/12/Payone-Logo-2020.jpg',
      ],
    }),
  ),
  merchantId: Schema.String.check(Schema.isPattern(/[0-9]+/)).annotate({
    description: 'identifier for the merchant',
    jsonSchemaExamples: ['12345'],
  }),
  mode: Schema.Literals(['live', 'test']).annotate({
    description: 'execution mode',
    jsonSchemaExamples: ['live'],
  }),
  notifyUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Url where the notification will be send after link was executed',
    }),
  ),
  paymentMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'visa',
        'mastercard',
        'amex',
        'paypal',
        'sofort',
        'paydirekt',
        'postfinance-e',
        'postfinance-card',
        'bancontact',
        'przelewy24',
        'alipay',
        'ideal',
        'eps',
        'giropay',
        'sepa',
      ]).annotate({ description: 'available payment methods', jsonSchemaExamples: ['visa'] }),
    ).annotate({
      description: 'list of available payment methods',
      jsonSchemaExamples: [['visa', 'mastercard']],
    }),
  ),
  portalId: Schema.String.check(Schema.isPattern(/[0-9]+/)).annotate({
    description: 'identifier for the portal',
    jsonSchemaExamples: ['1234567'],
  }),
  reference: Schema.String.check(Schema.isPattern(/[0-9a-zA-Z.\\-_\/]{1,20}/)).annotate({
    description: 'payment reference number, has to be unique per merchant and mode',
    jsonSchemaExamples: ['payment_1'],
  }),
  shipping: Schema.optionalKey(AddressDataDtoSchema),
  shoppingCart: Schema.Array(CartItemDtoSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(400),
  ),
  successUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'final redirect after a successful payment' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[0-9]+/)).annotate({
      description: 'identifier for the user',
      jsonSchemaExamples: ['12345678'],
    }),
  ),
}).annotate({ description: 'a link create request' })

export type LinkCreateRequest = Schema.Schema.Type<typeof LinkCreateRequestSchema>

export const LinkResponseSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'identifier for the subaccount',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'link activation status',
    jsonSchemaExamples: [true],
  }),
  amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1999999999n),
      )
      .annotate({
        description: 'total amount of all shopping cart items in lowest denomination',
        jsonSchemaExamples: [799],
      }),
  ),
  backgroundImage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'backgroundImage css property',
      jsonSchemaExamples: ['linear-gradient(to bottom right, #ffffff, #3295d6)'],
    }),
  ),
  billing: Schema.optionalKey(AddressDataDtoSchema),
  created: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'created time in ISO 8601 format' }),
  ),
  currency: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'currency code', jsonSchemaExamples: ['EUR'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'free format description of the payment',
      jsonSchemaExamples: ['This payment is awesome!!'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ).annotate({ description: 'customer email for invoices or payment notification' }),
  ),
  errorUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'final redirect after a failed payment' }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'link expiration date, the link will only be executable until end of that day',
      jsonSchemaExamples: ['2020-02-20'],
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({
      description: 'hash for the client API',
      jsonSchemaExamples: ['a42847abb8bfca62876ca64c0fa981f8'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 32, {
        expected: 'a string of 32 characters',
      }),
    ).annotate({
      description: 'link id',
      jsonSchemaExamples: ['HUENJ5FY124QHUENJ5FY124QHUENJ5FY'],
    }),
  ),
  intent: Schema.Literals(['authorization', 'preauthorization'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('authorization')))
    .annotate({ description: 'designates the type of transaction that will be created' }),
  invoiceInformation: Schema.optionalKey(InvoiceInformationDtoSchema),
  language: Schema.optionalKey(
    Schema.Literals(['de_DE', 'en_US']).annotate({
      description: 'link ISO language code',
      jsonSchemaExamples: ['en_US'],
    }),
  ),
  link: Schema.optionalKey(Schema.String.annotate({ description: 'customer payment link' })),
  logo: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'logo url',
      jsonSchemaExamples: [
        'https://www.payone.com/wp-content/uploads/2018/12/Payone-Logo-2020.jpg',
      ],
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'identifier for the merchant',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['live', 'test']).annotate({
      description: 'execution mode',
      jsonSchemaExamples: ['live'],
    }),
  ),
  modified: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last modified time in ISO 8601 format' }),
  ),
  notifyUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'notify url. If unset no notification will be send' }),
  ),
  paymentMethod: Schema.optionalKey(
    Schema.Literals([
      'visa',
      'mastercard',
      'amex',
      'paypal',
      'sofort',
      'paydirekt',
      'postfinance-e',
      'postfinance-card',
      'bancontact',
      'przelewy24',
      'alipay',
      'ideal',
      'eps',
      'giropay',
      'sepa',
    ]).annotate({ description: 'available payment methods', jsonSchemaExamples: ['visa'] }),
  ),
  paymentMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'visa',
        'mastercard',
        'amex',
        'paypal',
        'sofort',
        'paydirekt',
        'postfinance-e',
        'postfinance-card',
        'bancontact',
        'przelewy24',
        'alipay',
        'ideal',
        'eps',
        'giropay',
        'sepa',
      ]).annotate({ description: 'available payment methods', jsonSchemaExamples: ['visa'] }),
    ).annotate({
      description: 'list of available payment methods',
      jsonSchemaExamples: [['visa', 'mastercard']],
    }),
  ),
  paymentProcess: Schema.optionalKey(
    Schema.String.annotate({
      description: 'identifier of the created payment process.',
      jsonSchemaExamples: ['347867997'],
    }),
  ),
  portalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'identifier for the portal',
      jsonSchemaExamples: ['1234567'],
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'redirect url. empty if the payment process does not require a redirect.',
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'payment reference number, has to be unique per merchant and mode',
      jsonSchemaExamples: ['payment_1'],
    }),
  ),
  shipping: Schema.optionalKey(AddressDataDtoSchema),
  shoppingCart: Schema.optionalKey(Schema.Array(CartItemDtoSchema)),
  status: Schema.optionalKey(
    Schema.Literals(['ready', 'created', 'executed', 'expired', 'deactivated']).annotate({
      description: 'link status',
      jsonSchemaExamples: ['ready'],
    }),
  ),
  successUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'final redirect after a successful payment' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'identifier of the created user.',
      jsonSchemaExamples: ['356845874'],
    }),
  ),
})

export type LinkResponse = Schema.Schema.Type<typeof LinkResponseSchema>

export const SortSchema = Schema.Struct({
  empty: Schema.optionalKey(Schema.Boolean),
  sorted: Schema.optionalKey(Schema.Boolean),
  unsorted: Schema.optionalKey(Schema.Boolean),
})

export type Sort = Schema.Schema.Type<typeof SortSchema>

export const PageableSchema = Schema.Struct({
  offset: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  paged: Schema.optionalKey(Schema.Boolean),
  sort: Schema.optionalKey(SortSchema),
  unpaged: Schema.optionalKey(Schema.Boolean),
})

export type Pageable = Schema.Schema.Type<typeof PageableSchema>

export const PageLinkResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(LinkResponseSchema)),
  empty: Schema.optionalKey(Schema.Boolean),
  first: Schema.optionalKey(Schema.Boolean),
  last: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageable: Schema.optionalKey(PageableSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  sort: Schema.optionalKey(SortSchema),
  totalElements: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PageLinkResponse = Schema.Schema.Type<typeof PageLinkResponseSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      merchantId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
      accountId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
      portalId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
      mode: Schema.String.check(Schema.isPattern(/live|test/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageLinkResponseSchema),
})

export const postV1PaymentLinksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LinkCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LinkResponseSchema),
})

export const getV1PaymentLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      linkId: Schema.String.check(Schema.isPattern(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinkResponseSchema),
})

export const putV1PaymentLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      linkId: Schema.String.check(Schema.isPattern(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(LinkCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LinkResponseSchema),
})
