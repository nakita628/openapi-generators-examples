import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddressDataDtoSchema = v.partial(
  v.object({
    addressAddition: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('customer additional address line'),
      v.metadata({ examples: ['7th floor'] }),
    ),
    city: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[^\u0000\\!=<>?+;"*\d]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(50),
      ),
      v.description('customer city'),
      v.metadata({ examples: ['Kiel'] }),
    ),
    company: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
      v.description('customer company name'),
      v.metadata({ examples: ['PAYONE GmbH'] }),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.regex(/[A-Z]{2}/), v.codePoints(2)),
      v.description('customer country code (2 letter ISO-3166 code)'),
      v.metadata({ examples: ['DE'] }),
    ),
    firstName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description('customer first name'),
      v.metadata({ examples: ['John'] }),
    ),
    lastName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
      v.description('customer last name'),
      v.metadata({ examples: ['Doe'] }),
    ),
    state: v.pipe(
      v.pipe(v.string(), v.regex(/[A-Z]{2}/), v.codePoints(2)),
      v.description('customer state code'),
    ),
    street: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
      v.description('customer street name'),
      v.metadata({ examples: ['Fraunhoferstr. 2-4'] }),
    ),
    zip: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z_.\-\/]{2,10}/),
        v.minCodePoints(2),
        v.maxCodePoints(10),
      ),
      v.description('customer postcode'),
      v.metadata({ examples: ['24118'] }),
    ),
  }),
)

export type AddressDataDto = v.InferOutput<typeof AddressDataDtoSchema>

export const CartItemDtoSchema = v.object({
  deliveryDateEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('delivery period end date'),
      v.metadata({ examples: ['2021-01-01'] }),
    ),
  ),
  deliveryDateStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('delivery date'),
      v.metadata({ examples: ['2021-01-01'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('item description'),
      v.metadata({ examples: ['Potatoes'] }),
    ),
  ),
  number: v.pipe(
    v.pipe(
      v.string(),
      v.regex(/[0-9A-Za-z(){} +\-_#\/:\[\]]{1,32}/),
      v.minCodePoints(1),
      v.maxCodePoints(32),
    ),
    v.description('item number'),
    v.metadata({ examples: ['73883HFJ'] }),
  ),
  price: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(-1999999999n),
      v.maxValue(1999999999n),
    ),
    v.description('gross price of single item'),
    v.metadata({ examples: [1999] }),
  ),
  quantity: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(999999n),
    ),
    v.description('total number of ordered items'),
    v.metadata({ examples: [1] }),
  ),
  type: v.pipe(
    v.picklist(['goods', 'shipment', 'handling', 'voucher']),
    v.description('item type'),
    v.metadata({ examples: ['goods'] }),
  ),
  vatRate: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(9999n),
      ),
      v.description('vat rate (<100 in %, >=100 in bp)'),
      v.metadata({ examples: [20] }),
    ),
  ),
})

export type CartItemDto = v.InferOutput<typeof CartItemDtoSchema>

export const InvoiceInformationDtoSchema = v.pipe(
  v.partial(
    v.object({
      invoiceId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20)),
        v.description('id that should be put on the invoice'),
      ),
      invoiceText: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('short text that should be put after the invoice'),
      ),
    }),
  ),
  v.description('relevant information for the invoice module'),
)

export type InvoiceInformationDto = v.InferOutput<typeof InvoiceInformationDtoSchema>

export const LinkCreateRequestSchema = v.pipe(
  v.object({
    accountId: v.pipe(
      v.pipe(v.string(), v.regex(/[0-9]+/)),
      v.description('identifier for the subaccount'),
      v.metadata({ examples: ['12345'] }),
    ),
    active: v.pipe(
      v.optional(v.boolean(), true),
      v.description('link activation status'),
      v.metadata({ examples: [true] }),
    ),
    backgroundImage: v.optional(
      v.pipe(
        v.string(),
        v.description('backgroundImage css property'),
        v.metadata({ examples: ['linear-gradient(to bottom right, #ffffff, #3295d6)'] }),
      ),
    ),
    billing: v.optional(AddressDataDtoSchema),
    currency: v.pipe(
      v.picklist([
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
      ]),
      v.description('currency code'),
      v.metadata({ examples: ['EUR'] }),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description('free format description of the payment'),
        v.metadata({ examples: ['This payment is awesome!!'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(254)),
        v.description('email the invoice should be delivered to'),
      ),
    ),
    errorUrl: v.optional(v.pipe(v.string(), v.description('final redirect after a final payment'))),
    expiration: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'link expiration date, the link will only be executable until end of that day',
        ),
        v.metadata({ examples: ['2020-02-20'] }),
      ),
    ),
    intent: v.pipe(
      v.optional(v.picklist(['authorization', 'preauthorization']), 'authorization'),
      v.description('designates the type of transaction that will be created'),
    ),
    invoiceInformation: v.optional(InvoiceInformationDtoSchema),
    language: v.optional(
      v.pipe(
        v.picklist(['de_DE', 'en_US']),
        v.description('link ISO language code'),
        v.metadata({ examples: ['en_US'] }),
      ),
    ),
    logo: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('logo url'),
        v.metadata({
          examples: ['https://www.payone.com/wp-content/uploads/2018/12/Payone-Logo-2020.jpg'],
        }),
      ),
    ),
    merchantId: v.pipe(
      v.pipe(v.string(), v.regex(/[0-9]+/)),
      v.description('identifier for the merchant'),
      v.metadata({ examples: ['12345'] }),
    ),
    mode: v.pipe(
      v.picklist(['live', 'test']),
      v.description('execution mode'),
      v.metadata({ examples: ['live'] }),
    ),
    notifyUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('Url where the notification will be send after link was executed'),
      ),
    ),
    paymentMethods: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('available payment methods'),
            v.metadata({ examples: ['visa'] }),
          ),
        ),
        v.description('list of available payment methods'),
        v.metadata({ examples: [['visa', 'mastercard']] }),
      ),
    ),
    portalId: v.pipe(
      v.pipe(v.string(), v.regex(/[0-9]+/)),
      v.description('identifier for the portal'),
      v.metadata({ examples: ['1234567'] }),
    ),
    reference: v.pipe(
      v.pipe(v.string(), v.regex(/[0-9a-zA-Z.\\-_\/]{1,20}/)),
      v.description('payment reference number, has to be unique per merchant and mode'),
      v.metadata({ examples: ['payment_1'] }),
    ),
    shipping: v.optional(AddressDataDtoSchema),
    shoppingCart: v.pipe(v.array(CartItemDtoSchema), v.minLength(1), v.maxLength(400)),
    successUrl: v.optional(
      v.pipe(v.string(), v.description('final redirect after a successful payment')),
    ),
    userId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[0-9]+/)),
        v.description('identifier for the user'),
        v.metadata({ examples: ['12345678'] }),
      ),
    ),
  }),
  v.description('a link create request'),
)

export type LinkCreateRequest = v.InferOutput<typeof LinkCreateRequestSchema>

export const LinkResponseSchema = v.object({
  accountId: v.optional(
    v.pipe(
      v.string(),
      v.description('identifier for the subaccount'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  active: v.pipe(
    v.optional(v.boolean(), true),
    v.description('link activation status'),
    v.metadata({ examples: [true] }),
  ),
  amount: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1999999999n),
      ),
      v.description('total amount of all shopping cart items in lowest denomination'),
      v.metadata({ examples: [799] }),
    ),
  ),
  backgroundImage: v.optional(
    v.pipe(
      v.string(),
      v.description('backgroundImage css property'),
      v.metadata({ examples: ['linear-gradient(to bottom right, #ffffff, #3295d6)'] }),
    ),
  ),
  billing: v.optional(AddressDataDtoSchema),
  created: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('created time in ISO 8601 format'),
    ),
  ),
  currency: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('currency code'),
      v.metadata({ examples: ['EUR'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('free format description of the payment'),
      v.metadata({ examples: ['This payment is awesome!!'] }),
    ),
  ),
  email: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(254)),
      v.description('customer email for invoices or payment notification'),
    ),
  ),
  errorUrl: v.optional(v.pipe(v.string(), v.description('final redirect after a failed payment'))),
  expiration: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('link expiration date, the link will only be executable until end of that day'),
      v.metadata({ examples: ['2020-02-20'] }),
    ),
  ),
  hash: v.optional(
    v.pipe(
      v.string(),
      v.description('hash for the client API'),
      v.metadata({ examples: ['a42847abb8bfca62876ca64c0fa981f8'] }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.codePoints(32)),
      v.description('link id'),
      v.metadata({ examples: ['HUENJ5FY124QHUENJ5FY124QHUENJ5FY'] }),
    ),
  ),
  intent: v.pipe(
    v.optional(v.picklist(['authorization', 'preauthorization']), 'authorization'),
    v.description('designates the type of transaction that will be created'),
  ),
  invoiceInformation: v.optional(InvoiceInformationDtoSchema),
  language: v.optional(
    v.pipe(
      v.picklist(['de_DE', 'en_US']),
      v.description('link ISO language code'),
      v.metadata({ examples: ['en_US'] }),
    ),
  ),
  link: v.optional(v.pipe(v.string(), v.description('customer payment link'))),
  logo: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('logo url'),
      v.metadata({
        examples: ['https://www.payone.com/wp-content/uploads/2018/12/Payone-Logo-2020.jpg'],
      }),
    ),
  ),
  merchantId: v.optional(
    v.pipe(
      v.string(),
      v.description('identifier for the merchant'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  mode: v.optional(
    v.pipe(
      v.picklist(['live', 'test']),
      v.description('execution mode'),
      v.metadata({ examples: ['live'] }),
    ),
  ),
  modified: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last modified time in ISO 8601 format'),
    ),
  ),
  notifyUrl: v.optional(
    v.pipe(v.string(), v.description('notify url. If unset no notification will be send')),
  ),
  paymentMethod: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('available payment methods'),
      v.metadata({ examples: ['visa'] }),
    ),
  ),
  paymentMethods: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('available payment methods'),
          v.metadata({ examples: ['visa'] }),
        ),
      ),
      v.description('list of available payment methods'),
      v.metadata({ examples: [['visa', 'mastercard']] }),
    ),
  ),
  paymentProcess: v.optional(
    v.pipe(
      v.string(),
      v.description('identifier of the created payment process.'),
      v.metadata({ examples: ['347867997'] }),
    ),
  ),
  portalId: v.optional(
    v.pipe(
      v.string(),
      v.description('identifier for the portal'),
      v.metadata({ examples: ['1234567'] }),
    ),
  ),
  redirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('redirect url. empty if the payment process does not require a redirect.'),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
      v.description('payment reference number, has to be unique per merchant and mode'),
      v.metadata({ examples: ['payment_1'] }),
    ),
  ),
  shipping: v.optional(AddressDataDtoSchema),
  shoppingCart: v.optional(v.array(CartItemDtoSchema)),
  status: v.optional(
    v.pipe(
      v.picklist(['ready', 'created', 'executed', 'expired', 'deactivated']),
      v.description('link status'),
      v.metadata({ examples: ['ready'] }),
    ),
  ),
  successUrl: v.optional(
    v.pipe(v.string(), v.description('final redirect after a successful payment')),
  ),
  userId: v.optional(
    v.pipe(
      v.string(),
      v.description('identifier of the created user.'),
      v.metadata({ examples: ['356845874'] }),
    ),
  ),
})

export type LinkResponse = v.InferOutput<typeof LinkResponseSchema>

export const SortSchema = v.partial(
  v.object({ empty: v.boolean(), sorted: v.boolean(), unsorted: v.boolean() }),
)

export type Sort = v.InferOutput<typeof SortSchema>

export const PageableSchema = v.partial(
  v.object({
    offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    pageNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    paged: v.boolean(),
    sort: SortSchema,
    unpaged: v.boolean(),
  }),
)

export type Pageable = v.InferOutput<typeof PageableSchema>

export const PageLinkResponseSchema = v.partial(
  v.object({
    content: v.array(LinkResponseSchema),
    empty: v.boolean(),
    first: v.boolean(),
    last: v.boolean(),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    numberOfElements: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pageable: PageableSchema,
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sort: SortSchema,
    totalElements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PageLinkResponse = v.InferOutput<typeof PageLinkResponseSchema>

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
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    merchantId: v.pipe(v.string(), v.regex(/[0-9]+/)),
    accountId: v.pipe(v.string(), v.regex(/[0-9]+/)),
    portalId: v.pipe(v.string(), v.regex(/[0-9]+/)),
    mode: v.pipe(v.string(), v.regex(/live|test/)),
  }),
  response: PageLinkResponseSchema,
})

export const postV1PaymentLinksHandler = defineHandler({
  json: LinkCreateRequestSchema,
  response: LinkResponseSchema,
})

export const getV1PaymentLinksLinkIdHandler = defineHandler({
  param: v.object({
    linkId: v.pipe(v.string(), v.regex(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)),
  }),
  response: LinkResponseSchema,
})

export const putV1PaymentLinksLinkIdHandler = defineHandler({
  param: v.object({
    linkId: v.pipe(v.string(), v.regex(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)),
  }),
  json: LinkCreateRequestSchema,
  response: LinkResponseSchema,
})
