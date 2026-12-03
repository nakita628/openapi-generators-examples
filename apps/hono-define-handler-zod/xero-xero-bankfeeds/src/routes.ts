import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PaginationSchema = z.object({
  page: z
    .int()
    .meta({
      description:
        'Page number which specifies the set of records to retrieve. Example - https://api.xero.com/bankfeeds.xro/1.0/Statements?page=2 to get the second set of the records. When page value is not a number or a negative number, by default, the first set of records is returned.',
      examples: [1],
    })
    .exactOptional(),
  pageSize: z
    .int()
    .meta({
      description:
        'Page size which specifies how many records per page will be returned (default 50). Example - https://api.xero.com/bankfeeds.xro/1.0/Statements?pageSize=100 to specify page size of 100.',
      examples: [10],
    })
    .exactOptional(),
  pageCount: z
    .int()
    .meta({ description: 'Number of pages available', examples: [1] })
    .exactOptional(),
  itemCount: z
    .int()
    .meta({ description: 'Number of items returned', examples: [2] })
    .exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const CurrencyCodeSchema = z
  .enum([
    'AED',
    'AFN',
    'ALL',
    'AMD',
    'ANG',
    'AOA',
    'ARS',
    'AUD',
    'AWG',
    'AZN',
    'BAM',
    'BBD',
    'BDT',
    'BGN',
    'BHD',
    'BIF',
    'BMD',
    'BND',
    'BOB',
    'BRL',
    'BSD',
    'BTN',
    'BWP',
    'BYN',
    'BZD',
    'CAD',
    'CDF',
    'CHF',
    'CLP',
    'CNY',
    'COP',
    'CRC',
    'CUC',
    'CUP',
    'CVE',
    'CZK',
    'DJF',
    'DKK',
    'DOP',
    'DZD',
    'EGP',
    'ERN',
    'ETB',
    'EUR',
    'FJD',
    'FKP',
    'GBP',
    'GEL',
    'GGP',
    'GHS',
    'GIP',
    'GMD',
    'GNF',
    'GTQ',
    'GYD',
    'HKD',
    'HNL',
    'HRK',
    'HTG',
    'HUF',
    'IDR',
    'ILS',
    'IMP',
    'INR',
    'IQD',
    'IRR',
    'ISK',
    'JEP',
    'JMD',
    'JOD',
    'JPY',
    'KES',
    'KGS',
    'KHR',
    'KMF',
    'KPW',
    'KRW',
    'KWD',
    'KYD',
    'KZT',
    'LAK',
    'LBP',
    'LKR',
    'LRD',
    'LSL',
    'LYD',
    'MAD',
    'MDL',
    'MGA',
    'MKD',
    'MMK',
    'MNT',
    'MOP',
    'MRU',
    'MUR',
    'MVR',
    'MWK',
    'MXN',
    'MYR',
    'MZN',
    'NAD',
    'NGN',
    'NIO',
    'NOK',
    'NPR',
    'NZD',
    'OMR',
    'PAB',
    'PEN',
    'PGK',
    'PHP',
    'PKR',
    'PLN',
    'PYG',
    'QAR',
    'RON',
    'RSD',
    'RUB',
    'RWF',
    'SAR',
    'SBD',
    'SCR',
    'SDG',
    'SEK',
    'SGD',
    'SHP',
    'SLL',
    'SOS',
    'SPL',
    'SRD',
    'STN',
    'SVC',
    'SYP',
    'SZL',
    'THB',
    'TJS',
    'TMT',
    'TND',
    'TOP',
    'TRY',
    'TTD',
    'TVD',
    'TWD',
    'TZS',
    'UAH',
    'UGX',
    'USD',
    'UYU',
    'UZS',
    'VEF',
    'VND',
    'VUV',
    'WST',
    'XAF',
    'XCD',
    'XDR',
    'XOF',
    'XPF',
    'YER',
    'ZAR',
    'ZMW',
    'ZMK',
    'ZWD',
  ])
  .meta({
    description: '3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.',
    examples: ['AUD'],
  })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const CountryCodeSchema = z
  .enum([
    'AD',
    'AE',
    'AF',
    'AG',
    'AI',
    'AL',
    'AM',
    'AN',
    'AO',
    'AQ',
    'AR',
    'AS',
    'AT',
    'AU',
    'AW',
    'AZ',
    'BA',
    'BB',
    'BD',
    'BE',
    'BF',
    'BG',
    'BH',
    'BI',
    'BJ',
    'BL',
    'BM',
    'BN',
    'BO',
    'BR',
    'BS',
    'BT',
    'BW',
    'BY',
    'BZ',
    'CA',
    'CC',
    'CD',
    'CF',
    'CG',
    'CH',
    'CI',
    'CK',
    'CL',
    'CM',
    'CN',
    'CO',
    'CR',
    'CU',
    'CV',
    'CW',
    'CX',
    'CY',
    'CZ',
    'DE',
    'DJ',
    'DK',
    'DM',
    'DO',
    'DZ',
    'EC',
    'EE',
    'EG',
    'EH',
    'ER',
    'ES',
    'ET',
    'FI',
    'FJ',
    'FK',
    'FM',
    'FO',
    'FR',
    'GA',
    'GB',
    'GD',
    'GE',
    'GG',
    'GH',
    'GI',
    'GL',
    'GM',
    'GN',
    'GQ',
    'GR',
    'GT',
    'GU',
    'GW',
    'GY',
    'HK',
    'HN',
    'HR',
    'HT',
    'HU',
    'ID',
    'IE',
    'IL',
    'IM',
    'IN',
    'IO',
    'IQ',
    'IR',
    'IS',
    'IT',
    'JE',
    'JM',
    'JO',
    'JP',
    'KE',
    'KG',
    'KH',
    'KI',
    'KM',
    'KN',
    'KP',
    'KR',
    'KW',
    'KY',
    'KZ',
    'LA',
    'LB',
    'LC',
    'LI',
    'LK',
    'LR',
    'LS',
    'LT',
    'LU',
    'LV',
    'LY',
    'MA',
    'MC',
    'MD',
    'ME',
    'MF',
    'MG',
    'MH',
    'MK',
    'ML',
    'MM',
    'MN',
    'MO',
    'MP',
    'MR',
    'MS',
    'MT',
    'MU',
    'MV',
    'MW',
    'MX',
    'MY',
    'MZ',
    'NA',
    'NC',
    'NE',
    'NG',
    'NI',
    'NL',
    'NO',
    'NP',
    'NR',
    'NU',
    'NZ',
    'OM',
    'PA',
    'PE',
    'PF',
    'PG',
    'PH',
    'PK',
    'PL',
    'PM',
    'PN',
    'PR',
    'PS',
    'PT',
    'PW',
    'PY',
    'QA',
    'RE',
    'RO',
    'RS',
    'RU',
    'RW',
    'SA',
    'SB',
    'SC',
    'SD',
    'SE',
    'SG',
    'SH',
    'SI',
    'SJ',
    'SK',
    'SL',
    'SM',
    'SN',
    'SO',
    'SR',
    'SS',
    'ST',
    'SV',
    'SX',
    'SY',
    'SZ',
    'TC',
    'TD',
    'TG',
    'TH',
    'TJ',
    'TK',
    'TL',
    'TM',
    'TN',
    'TO',
    'TR',
    'TT',
    'TV',
    'TW',
    'TZ',
    'UA',
    'UG',
    'US',
    'UY',
    'UZ',
    'VA',
    'VC',
    'VE',
    'VG',
    'VI',
    'VN',
    'VU',
    'WF',
    'WS',
    'XK',
    'YE',
    'YT',
    'ZA',
    'ZM',
    'ZW',
  ])
  .meta({
    description:
      'ISO-3166 alpha-2 country code, e.g. US, AU This element is required only when the Application supports multi-region. Talk to your Partner Manager to confirm if this is the case.',
    examples: ['GB'],
  })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const ErrorSchema = z
  .object({
    title: z
      .string()
      .meta({
        description: 'Human readable high level error description.',
        examples: ['Invalid Application'],
      })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'The numeric HTTP Status Code, e.g. 404', examples: [403] })
      .exactOptional(),
    detail: z
      .string()
      .meta({
        description: 'Human readable detailed error description.',
        examples: ['The application has not been configured to use these API endpoints.'],
      })
      .exactOptional(),
    type: z
      .enum([
        'invalid-request',
        'invalid-application',
        'invalid-feed-connection',
        'duplicate-statement',
        'invalid-end-balance',
        'invalid-start-and-end-date',
        'invalid-start-date',
        'internal-error',
        'feed-already-connected-in-current-organisation',
        'invalid-end-date',
        'statement-not-found',
        'feed-connected-in-different-organisation',
        'feed-already-connected-in-different-organisation',
        'bank-feed-not-found',
        'invalid-country-specified',
        'invalid-organisation-bank-feeds',
        'invalid-organisation-multi-currency',
        'invalid-feed-connection-for-organisation',
        'invalid-user-role',
        'account-not-valid',
        'feed-not-found-or-already-deleted',
      ])
      .meta({ description: 'Identifies the type of error.', examples: ['invalid-application'] })
      .exactOptional(),
  })
  .meta({
    description:
      'On error, the API consumer will receive an HTTP response with a HTTP Status Code of 4xx or 5xx and a Content-Type of application/problem+json.',
  })

export type Error = z.infer<typeof ErrorSchema>

export const FeedConnectionSchema = z
  .object({
    id: z
      .uuid()
      .meta({
        description: 'GUID used to identify the Account.',
        examples: ['0d3cf8d-95dc-4466-8dc0-47e6d1197e28'],
      })
      .exactOptional(),
    accountToken: z
      .string()
      .meta({
        description:
          'This account identifier is generated by the financial institute (FI). This must be unique for your financial institute.',
        examples: ['10000123'],
      })
      .exactOptional(),
    accountNumber: z
      .string()
      .meta({
        description:
          'String(40) when AccountType is BANK String(4) when AccountType is CREDITCARD The Account Number is used to match the feed to a Xero Bank Account. The API will create a new Xero Bank Account if a match to an existing Xero Bank Account is not found. Only the last 4 digits must be supplied for Credit Card numbers. Must be included if AccountId is not specified.',
        examples: ['3809087654321500'],
      })
      .exactOptional(),
    accountName: z
      .string()
      .meta({
        description:
          'The Account Name will be used for the creation of a new Xero Bank Account if a matching Xero Bank Account is not found.',
        examples: ["Joe's Savings Account"],
      })
      .exactOptional(),
    accountId: z
      .uuid()
      .meta({
        description:
          'Xero identifier for a bank account in Xero. Must be included if AccountNumber is not specified.',
        examples: ['079a88ea-276d-41fb-a1f1-366ef3e22921'],
      })
      .exactOptional(),
    accountType: z
      .enum(['BANK', 'CREDITCARD'])
      .meta({
        description:
          'High level bank account type - BANK CREDITCARD BANK encompasses all bank account types other than credit cards.',
        examples: ['BANK'],
      })
      .exactOptional(),
    currency: CurrencyCodeSchema.exactOptional(),
    country: CountryCodeSchema.exactOptional(),
    status: z
      .enum(['PENDING', 'REJECTED'])
      .meta({ description: 'the current status of the feed connection', examples: ['REJECTED'] })
      .exactOptional(),
    error: ErrorSchema.exactOptional(),
  })
  .meta({
    externalDocs: {
      url: 'https://developer.xero.com/documentation/bank-feeds-api/feed-connections',
    },
  })

export type FeedConnection = z.infer<typeof FeedConnectionSchema>

export const FeedConnectionsSchema = z
  .object({
    pagination: PaginationSchema.exactOptional(),
    items: z.array(FeedConnectionSchema).exactOptional(),
  })
  .meta({
    externalDocs: {
      url: 'https://developer.xero.com/documentation/bank-feeds-api/feed-connections',
    },
  })

export type FeedConnections = z.infer<typeof FeedConnectionsSchema>

export const CreditDebitIndicatorSchema = z
  .enum(['CREDIT', 'DEBIT'])
  .meta({
    description:
      'If the statement balances are credit or debit, the CreditDebitIndicator should be specified from the perspective of the Customer.',
  })

export type CreditDebitIndicator = z.infer<typeof CreditDebitIndicatorSchema>

export const StartBalanceSchema = z
  .object({
    amount: z
      .number()
      .meta({
        description: 'decimal(19,4) unsigned Opening/closing balance amount.',
        examples: ['9.0000'],
      })
      .exactOptional(),
    creditDebitIndicator: CreditDebitIndicatorSchema.exactOptional(),
  })
  .meta({ description: 'The starting balance of the statement' })

export type StartBalance = z.infer<typeof StartBalanceSchema>

export const EndBalanceSchema = z
  .object({
    amount: z
      .number()
      .meta({ examples: ['10.1340'] })
      .exactOptional(),
    creditDebitIndicator: CreditDebitIndicatorSchema.exactOptional(),
  })
  .meta({
    description:
      'The StartBalance plus all the Statement Line Amounts should be equal to the EndBalance Amount.',
  })

export type EndBalance = z.infer<typeof EndBalanceSchema>

export const StatementLineSchema = z
  .object({
    postedDate: z.iso
      .date()
      .meta({
        description:
          'The date that the transaction was processed or cleared as seen in internet banking ISO-8601 YYYY-MM-DD',
        examples: ['2018-06-10'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Transaction description',
        examples: ['Description for statement line 2'],
      })
      .exactOptional(),
    amount: z
      .number()
      .meta({ description: 'Transaction amount', examples: ['5.00'] })
      .exactOptional(),
    creditDebitIndicator: CreditDebitIndicatorSchema.exactOptional(),
    transactionId: z
      .string()
      .meta({
        description:
          "Financial institute's internal transaction identifier. If provided this field is factored into duplicate detection.",
        examples: ['transaction-id-2'],
      })
      .exactOptional(),
    payeeName: z
      .string()
      .meta({
        description: 'Typically the merchant or payee name',
        examples: ['Payee name for statement line 2'],
      })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description: 'Optional field to enhance the Description',
        examples: ['Reference for statement line 2'],
      })
      .exactOptional(),
    chequeNumber: z
      .string()
      .meta({ description: 'The cheque/check number', examples: ['021'] })
      .exactOptional(),
    transactionType: z
      .string()
      .meta({ description: 'Descriptive transaction type', examples: ['Refund'] })
      .exactOptional(),
  })
  .meta({ description: 'the lines details for a statement' })

export type StatementLine = z.infer<typeof StatementLineSchema>

export const StatementLinesSchema = z.array(StatementLineSchema)

export type StatementLines = z.infer<typeof StatementLinesSchema>

export const StatementSchema = z.object({
  id: z
    .uuid()
    .meta({
      description: 'GUID used to identify the Statement.',
      examples: ['ba4f3127-5e46-427d-80ea-dea2fcd26afe'],
    })
    .exactOptional(),
  feedConnectionId: z
    .uuid()
    .meta({
      description:
        'The Xero generated feed connection Id that identifies the Xero Bank Account Container into which the statement should be delivered. This is obtained by calling GET FeedConnections.',
      examples: ['87cb0dc8-fa32-409c-b622-19f8de8dcc83'],
    })
    .exactOptional(),
  status: z
    .enum(['PENDING', 'REJECTED', 'DELIVERED'])
    .meta({ description: 'Current status of statements', examples: ['PENDING'] })
    .exactOptional(),
  startDate: z.iso
    .date()
    .meta({
      description:
        'Opening balance date (can be no older than one year from the current date) ISO-8601 YYYY-MM-DD',
      examples: ['2018-07-27'],
    })
    .exactOptional(),
  endDate: z.iso
    .date()
    .meta({ description: 'Closing balance date ISO-8601 YYYY-MM-DD', examples: ['2018-07-27'] })
    .exactOptional(),
  startBalance: StartBalanceSchema.exactOptional(),
  endBalance: EndBalanceSchema.exactOptional(),
  statementLines: StatementLinesSchema.exactOptional(),
  errors: z.array(ErrorSchema).exactOptional(),
  statementLineCount: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type Statement = z.infer<typeof StatementSchema>

export const StatementsSchema = z
  .object({
    pagination: PaginationSchema.exactOptional(),
    items: z.array(StatementSchema).exactOptional(),
  })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/bank-feeds-api/statements' },
  })

export type Statements = z.infer<typeof StatementsSchema>

export const RequiredHeaderParamsSchema = z.string()
export const IdempotencyKeyParamsSchema = z.string()

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'For more information visit https://developer.xero.com/documentation/oauth2/overview',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        email: 'Grant read-only access to your email',
        openid: 'Grant read-only access to your open id',
        profile: 'your profile information',
        bankfeeds: 'Grant read-write access to bankfeeds',
      },
    },
  },
}

export const getFeedConnectionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: FeedConnectionsSchema,
})

export const postFeedConnectionsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: FeedConnectionsSchema,
  response: FeedConnectionsSchema,
})

export const getFeedConnectionsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: FeedConnectionSchema,
})

export const postFeedConnectionsDeleteRequestsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: FeedConnectionsSchema,
  response: FeedConnectionsSchema,
})

export const getStatementsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'xero-application-id': z
      .string()
      .default('00000000-0000-0000-0000-0000000010000')
      .exactOptional(),
    'xero-user-id': z.string().default('00000000-0000-0000-0000-0000030000000').exactOptional(),
  }),
  response: StatementsSchema,
})

export const postStatementsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: StatementsSchema,
  response: StatementsSchema,
})

export const getStatementsStatementIdHandler = defineHandler({
  param: z.object({ statementId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: StatementSchema,
})
