import * as z from 'zod'

export const AddressDataDtoSchema = z
  .object({
    addressAddition: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'customer additional address line', examples: ['7th floor'] })
      .exactOptional(),
    city: z
      .string()
      .regex(/^[^\u0000\\!=<>?+;"*\d]+$/)
      .min(1)
      .max(50)
      .meta({ description: 'customer city', examples: ['Kiel'] })
      .exactOptional(),
    company: z
      .string()
      .min(2)
      .max(50)
      .meta({ description: 'customer company name', examples: ['PAYONE GmbH'] })
      .exactOptional(),
    country: z
      .string()
      .regex(/[A-Z]{2}/)
      .length(2)
      .meta({ description: 'customer country code (2 letter ISO-3166 code)', examples: ['DE'] })
      .exactOptional(),
    firstName: z
      .string()
      .min(1)
      .max(50)
      .meta({ description: 'customer first name', examples: ['John'] })
      .exactOptional(),
    lastName: z
      .string()
      .min(2)
      .max(50)
      .meta({ description: 'customer last name', examples: ['Doe'] })
      .exactOptional(),
    state: z
      .string()
      .regex(/[A-Z]{2}/)
      .length(2)
      .meta({ description: 'customer state code' })
      .exactOptional(),
    street: z
      .string()
      .min(2)
      .max(50)
      .meta({ description: 'customer street name', examples: ['Fraunhoferstr. 2-4'] })
      .exactOptional(),
    zip: z
      .string()
      .regex(/[0-9A-Za-z_.\-\/]{2,10}/)
      .min(2)
      .max(10)
      .meta({ description: 'customer postcode', examples: ['24118'] })
      .exactOptional(),
  })
  .meta({ ref: 'AddressDataDto' })

export type AddressDataDto = z.infer<typeof AddressDataDtoSchema>

export const CartItemDtoSchema = z
  .object({
    deliveryDateEnd: z.iso
      .date()
      .meta({ description: 'delivery period end date', examples: ['2021-01-01'] })
      .exactOptional(),
    deliveryDateStart: z.iso
      .date()
      .meta({ description: 'delivery date', examples: ['2021-01-01'] })
      .exactOptional(),
    description: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'item description', examples: ['Potatoes'] })
      .exactOptional(),
    number: z
      .string()
      .regex(/[0-9A-Za-z(){} +\-_#\/:\[\]]{1,32}/)
      .min(1)
      .max(32)
      .meta({ description: 'item number', examples: ['73883HFJ'] }),
    price: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-1999999999n).max(1999999999n))
      .meta({ description: 'gross price of single item', examples: [1999] }),
    quantity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(999999n))
      .meta({ description: 'total number of ordered items', examples: [1] }),
    type: z
      .enum(['goods', 'shipment', 'handling', 'voucher'])
      .meta({ description: 'item type', examples: ['goods'] }),
    vatRate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(9999n))
      .meta({ description: 'vat rate (<100 in %, >=100 in bp)', examples: [20] })
      .exactOptional(),
  })
  .meta({ ref: 'CartItemDto' })

export type CartItemDto = z.infer<typeof CartItemDtoSchema>

export const InvoiceInformationDtoSchema = z
  .object({
    invoiceId: z
      .string()
      .min(0)
      .max(20)
      .meta({ description: 'id that should be put on the invoice' })
      .exactOptional(),
    invoiceText: z
      .string()
      .min(0)
      .max(255)
      .meta({ description: 'short text that should be put after the invoice' })
      .exactOptional(),
  })
  .meta({ description: 'relevant information for the invoice module' })
  .meta({ ref: 'InvoiceInformationDto' })

export type InvoiceInformationDto = z.infer<typeof InvoiceInformationDtoSchema>

export const LinkCreateRequestSchema = z
  .object({
    accountId: z
      .string()
      .regex(/[0-9]+/)
      .meta({ description: 'identifier for the subaccount', examples: ['12345'] }),
    active: z
      .boolean()
      .default(true)
      .meta({ description: 'link activation status', examples: [true] })
      .exactOptional(),
    backgroundImage: z
      .string()
      .meta({
        description: 'backgroundImage css property',
        examples: ['linear-gradient(to bottom right, #ffffff, #3295d6)'],
      })
      .exactOptional(),
    billing: AddressDataDtoSchema.exactOptional(),
    currency: z
      .enum([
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
      ])
      .meta({ description: 'currency code', examples: ['EUR'] }),
    description: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description: 'free format description of the payment',
        examples: ['This payment is awesome!!'],
      })
      .exactOptional(),
    email: z
      .string()
      .min(4)
      .max(254)
      .meta({ description: 'email the invoice should be delivered to' })
      .exactOptional(),
    errorUrl: z
      .string()
      .meta({ description: 'final redirect after a final payment' })
      .exactOptional(),
    expiration: z.iso
      .date()
      .meta({
        description: 'link expiration date, the link will only be executable until end of that day',
        examples: ['2020-02-20'],
      })
      .exactOptional(),
    intent: z
      .enum(['authorization', 'preauthorization'])
      .default('authorization')
      .meta({ description: 'designates the type of transaction that will be created' })
      .exactOptional(),
    invoiceInformation: InvoiceInformationDtoSchema.exactOptional(),
    language: z
      .enum(['de_DE', 'en_US'])
      .meta({ description: 'link ISO language code', examples: ['en_US'] })
      .exactOptional(),
    logo: z
      .url()
      .meta({
        description: 'logo url',
        examples: ['https://www.payone.com/wp-content/uploads/2018/12/Payone-Logo-2020.jpg'],
      })
      .exactOptional(),
    merchantId: z
      .string()
      .regex(/[0-9]+/)
      .meta({ description: 'identifier for the merchant', examples: ['12345'] }),
    mode: z.enum(['live', 'test']).meta({ description: 'execution mode', examples: ['live'] }),
    notifyUrl: z
      .string()
      .meta({ description: 'Url where the notification will be send after link was executed' })
      .exactOptional(),
    paymentMethods: z
      .array(
        z
          .enum([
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
          ])
          .meta({ description: 'available payment methods', examples: ['visa'] }),
      )
      .meta({
        description: 'list of available payment methods',
        examples: [['visa', 'mastercard']],
      })
      .exactOptional(),
    portalId: z
      .string()
      .regex(/[0-9]+/)
      .meta({ description: 'identifier for the portal', examples: ['1234567'] }),
    reference: z
      .string()
      .regex(/[0-9a-zA-Z.\\-_\/]{1,20}/)
      .meta({
        description: 'payment reference number, has to be unique per merchant and mode',
        examples: ['payment_1'],
      }),
    shipping: AddressDataDtoSchema.exactOptional(),
    shoppingCart: z.array(CartItemDtoSchema).min(1).max(400),
    successUrl: z
      .string()
      .meta({ description: 'final redirect after a successful payment' })
      .exactOptional(),
    userId: z
      .string()
      .regex(/[0-9]+/)
      .meta({ description: 'identifier for the user', examples: ['12345678'] })
      .exactOptional(),
  })
  .meta({ description: 'a link create request' })
  .meta({ ref: 'LinkCreateRequest' })

export type LinkCreateRequest = z.infer<typeof LinkCreateRequestSchema>

export const LinkResponseSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'identifier for the subaccount', examples: ['12345'] })
      .exactOptional(),
    active: z
      .boolean()
      .default(true)
      .meta({ description: 'link activation status', examples: [true] })
      .exactOptional(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(1999999999n))
      .meta({
        description: 'total amount of all shopping cart items in lowest denomination',
        examples: [799],
      })
      .exactOptional(),
    backgroundImage: z
      .string()
      .meta({
        description: 'backgroundImage css property',
        examples: ['linear-gradient(to bottom right, #ffffff, #3295d6)'],
      })
      .exactOptional(),
    billing: AddressDataDtoSchema.exactOptional(),
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'created time in ISO 8601 format' })
      .exactOptional(),
    currency: z
      .enum([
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
      ])
      .meta({ description: 'currency code', examples: ['EUR'] })
      .exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({
        description: 'free format description of the payment',
        examples: ['This payment is awesome!!'],
      })
      .exactOptional(),
    email: z
      .string()
      .min(4)
      .max(254)
      .meta({ description: 'customer email for invoices or payment notification' })
      .exactOptional(),
    errorUrl: z
      .string()
      .meta({ description: 'final redirect after a failed payment' })
      .exactOptional(),
    expiration: z.iso
      .date()
      .meta({
        description: 'link expiration date, the link will only be executable until end of that day',
        examples: ['2020-02-20'],
      })
      .exactOptional(),
    hash: z
      .string()
      .meta({
        description: 'hash for the client API',
        examples: ['a42847abb8bfca62876ca64c0fa981f8'],
      })
      .exactOptional(),
    id: z
      .string()
      .length(32)
      .meta({ description: 'link id', examples: ['HUENJ5FY124QHUENJ5FY124QHUENJ5FY'] })
      .exactOptional(),
    intent: z
      .enum(['authorization', 'preauthorization'])
      .default('authorization')
      .meta({ description: 'designates the type of transaction that will be created' })
      .exactOptional(),
    invoiceInformation: InvoiceInformationDtoSchema.exactOptional(),
    language: z
      .enum(['de_DE', 'en_US'])
      .meta({ description: 'link ISO language code', examples: ['en_US'] })
      .exactOptional(),
    link: z.string().meta({ description: 'customer payment link' }).exactOptional(),
    logo: z
      .url()
      .meta({
        description: 'logo url',
        examples: ['https://www.payone.com/wp-content/uploads/2018/12/Payone-Logo-2020.jpg'],
      })
      .exactOptional(),
    merchantId: z
      .string()
      .meta({ description: 'identifier for the merchant', examples: ['12345'] })
      .exactOptional(),
    mode: z
      .enum(['live', 'test'])
      .meta({ description: 'execution mode', examples: ['live'] })
      .exactOptional(),
    modified: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'last modified time in ISO 8601 format' })
      .exactOptional(),
    notifyUrl: z
      .string()
      .meta({ description: 'notify url. If unset no notification will be send' })
      .exactOptional(),
    paymentMethod: z
      .enum([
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
      ])
      .meta({ description: 'available payment methods', examples: ['visa'] })
      .exactOptional(),
    paymentMethods: z
      .array(
        z
          .enum([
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
          ])
          .meta({ description: 'available payment methods', examples: ['visa'] }),
      )
      .meta({
        description: 'list of available payment methods',
        examples: [['visa', 'mastercard']],
      })
      .exactOptional(),
    paymentProcess: z
      .string()
      .meta({ description: 'identifier of the created payment process.', examples: ['347867997'] })
      .exactOptional(),
    portalId: z
      .string()
      .meta({ description: 'identifier for the portal', examples: ['1234567'] })
      .exactOptional(),
    redirectUrl: z
      .string()
      .meta({
        description: 'redirect url. empty if the payment process does not require a redirect.',
      })
      .exactOptional(),
    reference: z
      .string()
      .min(1)
      .max(20)
      .meta({
        description: 'payment reference number, has to be unique per merchant and mode',
        examples: ['payment_1'],
      })
      .exactOptional(),
    shipping: AddressDataDtoSchema.exactOptional(),
    shoppingCart: z.array(CartItemDtoSchema).exactOptional(),
    status: z
      .enum(['ready', 'created', 'executed', 'expired', 'deactivated'])
      .meta({ description: 'link status', examples: ['ready'] })
      .exactOptional(),
    successUrl: z
      .string()
      .meta({ description: 'final redirect after a successful payment' })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'identifier of the created user.', examples: ['356845874'] })
      .exactOptional(),
  })
  .meta({ ref: 'LinkResponse' })

export type LinkResponse = z.infer<typeof LinkResponseSchema>

export const SortSchema = z
  .object({
    empty: z.boolean().exactOptional(),
    sorted: z.boolean().exactOptional(),
    unsorted: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Sort' })

export type Sort = z.infer<typeof SortSchema>

export const PageableSchema = z
  .object({
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    pageNumber: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    paged: z.boolean().exactOptional(),
    sort: SortSchema.exactOptional(),
    unpaged: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Pageable' })

export type Pageable = z.infer<typeof PageableSchema>

export const PageLinkResponseSchema = z
  .object({
    content: z.array(LinkResponseSchema).exactOptional(),
    empty: z.boolean().exactOptional(),
    first: z.boolean().exactOptional(),
    last: z.boolean().exactOptional(),
    number: z.int32().exactOptional(),
    numberOfElements: z.int32().exactOptional(),
    pageable: PageableSchema.exactOptional(),
    size: z.int32().exactOptional(),
    sort: SortSchema.exactOptional(),
    totalElements: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalPages: z.int32().exactOptional(),
  })
  .meta({ ref: 'PageLinkResponse' })

export type PageLinkResponse = z.infer<typeof PageLinkResponseSchema>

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
