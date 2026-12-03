import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PaginationSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page number which specifies the set of records to retrieve. Example - https://api.xero.com/bankfeeds.xro/1.0/Statements?page=2 to get the second set of the records. When page value is not a number or a negative number, by default, the first set of records is returned.',
      jsonSchemaExamples: [1],
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Page size which specifies how many records per page will be returned (default 50). Example - https://api.xero.com/bankfeeds.xro/1.0/Statements?pageSize=100 to specify page size of 100.',
      jsonSchemaExamples: [10],
    }),
  ),
  pageCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of pages available',
      jsonSchemaExamples: [1],
    }),
  ),
  itemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items returned',
      jsonSchemaExamples: [2],
    }),
  ),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const CurrencyCodeSchema = Schema.Literals([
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
]).annotate({
  description: '3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.',
  jsonSchemaExamples: ['AUD'],
})

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const CountryCodeSchema = Schema.Literals([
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
]).annotate({
  description:
    'ISO-3166 alpha-2 country code, e.g. US, AU This element is required only when the Application supports multi-region. Talk to your Partner Manager to confirm if this is the case.',
  jsonSchemaExamples: ['GB'],
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const ErrorSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable high level error description.',
      jsonSchemaExamples: ['Invalid Application'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The numeric HTTP Status Code, e.g. 404',
      jsonSchemaExamples: [403],
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable detailed error description.',
      jsonSchemaExamples: ['The application has not been configured to use these API endpoints.'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Identifies the type of error.',
      jsonSchemaExamples: ['invalid-application'],
    }),
  ),
}).annotate({
  description:
    'On error, the API consumer will receive an HTTP response with a HTTP Status Code of 4xx or 5xx and a Content-Type of application/problem+json.',
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FeedConnectionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'GUID used to identify the Account.',
      jsonSchemaExamples: ['0d3cf8d-95dc-4466-8dc0-47e6d1197e28'],
    }),
  ),
  accountToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This account identifier is generated by the financial institute (FI). This must be unique for your financial institute.',
      jsonSchemaExamples: ['10000123'],
    }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String(40) when AccountType is BANK String(4) when AccountType is CREDITCARD The Account Number is used to match the feed to a Xero Bank Account. The API will create a new Xero Bank Account if a match to an existing Xero Bank Account is not found. Only the last 4 digits must be supplied for Credit Card numbers. Must be included if AccountId is not specified.',
      jsonSchemaExamples: ['3809087654321500'],
    }),
  ),
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Account Name will be used for the creation of a new Xero Bank Account if a matching Xero Bank Account is not found.',
      jsonSchemaExamples: ["Joe's Savings Account"],
    }),
  ),
  accountId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Xero identifier for a bank account in Xero. Must be included if AccountNumber is not specified.',
      jsonSchemaExamples: ['079a88ea-276d-41fb-a1f1-366ef3e22921'],
    }),
  ),
  accountType: Schema.optionalKey(
    Schema.Literals(['BANK', 'CREDITCARD']).annotate({
      description:
        'High level bank account type - BANK CREDITCARD BANK encompasses all bank account types other than credit cards.',
      jsonSchemaExamples: ['BANK'],
    }),
  ),
  currency: Schema.optionalKey(CurrencyCodeSchema),
  country: Schema.optionalKey(CountryCodeSchema),
  status: Schema.optionalKey(
    Schema.Literals(['PENDING', 'REJECTED']).annotate({
      description: 'the current status of the feed connection',
      jsonSchemaExamples: ['REJECTED'],
    }),
  ),
  error: Schema.optionalKey(ErrorSchema),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/bank-feeds-api/feed-connections',
  },
})

export type FeedConnection = Schema.Schema.Type<typeof FeedConnectionSchema>

export const FeedConnectionsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  items: Schema.optionalKey(Schema.Array(FeedConnectionSchema)),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/bank-feeds-api/feed-connections',
  },
})

export type FeedConnections = Schema.Schema.Type<typeof FeedConnectionsSchema>

export const CreditDebitIndicatorSchema = Schema.Literals(['CREDIT', 'DEBIT']).annotate({
  description:
    'If the statement balances are credit or debit, the CreditDebitIndicator should be specified from the perspective of the Customer.',
})

export type CreditDebitIndicator = Schema.Schema.Type<typeof CreditDebitIndicatorSchema>

export const StartBalanceSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'decimal(19,4) unsigned Opening/closing balance amount.',
      jsonSchemaExamples: ['9.0000'],
    }),
  ),
  creditDebitIndicator: Schema.optionalKey(CreditDebitIndicatorSchema),
}).annotate({ description: 'The starting balance of the statement' })

export type StartBalance = Schema.Schema.Type<typeof StartBalanceSchema>

export const EndBalanceSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10.1340'] })),
  creditDebitIndicator: Schema.optionalKey(CreditDebitIndicatorSchema),
}).annotate({
  description:
    'The StartBalance plus all the Statement Line Amounts should be equal to the EndBalance Amount.',
})

export type EndBalance = Schema.Schema.Type<typeof EndBalanceSchema>

export const StatementLineSchema = Schema.Struct({
  postedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date that the transaction was processed or cleared as seen in internet banking ISO-8601 YYYY-MM-DD',
      jsonSchemaExamples: ['2018-06-10'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Transaction description',
      jsonSchemaExamples: ['Description for statement line 2'],
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Transaction amount', jsonSchemaExamples: ['5.00'] }),
  ),
  creditDebitIndicator: Schema.optionalKey(CreditDebitIndicatorSchema),
  transactionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Financial institute's internal transaction identifier. If provided this field is factored into duplicate detection.",
      jsonSchemaExamples: ['transaction-id-2'],
    }),
  ),
  payeeName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Typically the merchant or payee name',
      jsonSchemaExamples: ['Payee name for statement line 2'],
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional field to enhance the Description',
      jsonSchemaExamples: ['Reference for statement line 2'],
    }),
  ),
  chequeNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cheque/check number', jsonSchemaExamples: ['021'] }),
  ),
  transactionType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Descriptive transaction type',
      jsonSchemaExamples: ['Refund'],
    }),
  ),
}).annotate({ description: 'the lines details for a statement' })

export type StatementLine = Schema.Schema.Type<typeof StatementLineSchema>

export const StatementLinesSchema = Schema.Array(StatementLineSchema)

export type StatementLines = Schema.Schema.Type<typeof StatementLinesSchema>

export const StatementSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'GUID used to identify the Statement.',
      jsonSchemaExamples: ['ba4f3127-5e46-427d-80ea-dea2fcd26afe'],
    }),
  ),
  feedConnectionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The Xero generated feed connection Id that identifies the Xero Bank Account Container into which the statement should be delivered. This is obtained by calling GET FeedConnections.',
      jsonSchemaExamples: ['87cb0dc8-fa32-409c-b622-19f8de8dcc83'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['PENDING', 'REJECTED', 'DELIVERED']).annotate({
      description: 'Current status of statements',
      jsonSchemaExamples: ['PENDING'],
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Opening balance date (can be no older than one year from the current date) ISO-8601 YYYY-MM-DD',
      jsonSchemaExamples: ['2018-07-27'],
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Closing balance date ISO-8601 YYYY-MM-DD',
      jsonSchemaExamples: ['2018-07-27'],
    }),
  ),
  startBalance: Schema.optionalKey(StartBalanceSchema),
  endBalance: Schema.optionalKey(EndBalanceSchema),
  statementLines: Schema.optionalKey(StatementLinesSchema),
  errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
  statementLineCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type Statement = Schema.Schema.Type<typeof StatementSchema>

export const StatementsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  items: Schema.optionalKey(Schema.Array(StatementSchema)),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/bank-feeds-api/statements',
  },
})

export type Statements = Schema.Schema.Type<typeof StatementsSchema>

export const RequiredHeaderParamsSchema = Schema.String
export const IdempotencyKeyParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [100] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(FeedConnectionsSchema),
})

export const postFeedConnectionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FeedConnectionsSchema),
  response: Schema.toStandardSchemaV1(FeedConnectionsSchema),
})

export const getFeedConnectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(FeedConnectionSchema),
})

export const postFeedConnectionsDeleteRequestsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FeedConnectionsSchema),
  response: Schema.toStandardSchemaV1(FeedConnectionsSchema),
})

export const getStatementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'xero-application-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('00000000-0000-0000-0000-0000000010000')),
      ),
      'xero-user-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('00000000-0000-0000-0000-0000030000000')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatementsSchema),
})

export const postStatementsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StatementsSchema),
  response: Schema.toStandardSchemaV1(StatementsSchema),
})

export const getStatementsStatementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ statementId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(StatementSchema),
})
