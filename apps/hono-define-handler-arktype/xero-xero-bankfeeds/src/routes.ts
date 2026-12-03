import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PaginationSchema = type({
  'page?': type('number.integer').describe(
    'Page number which specifies the set of records to retrieve. Example - https://api.xero.com/bankfeeds.xro/1.0/Statements?page=2 to get the second set of the records. When page value is not a number or a negative number, by default, the first set of records is returned.',
  ),
  'pageSize?': type('number.integer').describe(
    'Page size which specifies how many records per page will be returned (default 50). Example - https://api.xero.com/bankfeeds.xro/1.0/Statements?pageSize=100 to specify page size of 100.',
  ),
  'pageCount?': type('number.integer').describe('Number of pages available'),
  'itemCount?': type('number.integer').describe('Number of items returned'),
})

export type Pagination = typeof PaginationSchema.infer

export const CurrencyCodeSchema = type
  .enumerated(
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
  )
  .describe('3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.')

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const CountryCodeSchema = type
  .enumerated(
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
  )
  .describe(
    'ISO-3166 alpha-2 country code, e.g. US, AU This element is required only when the Application supports multi-region. Talk to your Partner Manager to confirm if this is the case.',
  )

export type CountryCode = typeof CountryCodeSchema.infer

export const ErrorSchema = type({
  'title?': type('string').describe('Human readable high level error description.'),
  'status?': type('number.integer').describe('The numeric HTTP Status Code, e.g. 404'),
  'detail?': type('string').describe('Human readable detailed error description.'),
  'type?': type
    .enumerated(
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
    )
    .describe('Identifies the type of error.'),
}).describe(
  'On error, the API consumer will receive an HTTP response with a HTTP Status Code of 4xx or 5xx and a Content-Type of application/problem+json.',
)

export type Error = typeof ErrorSchema.infer

export const FeedConnectionSchema = type({
  'id?': type('string.uuid').describe('GUID used to identify the Account.'),
  'accountToken?': type('string').describe(
    'This account identifier is generated by the financial institute (FI). This must be unique for your financial institute.',
  ),
  'accountNumber?': type('string').describe(
    'String(40) when AccountType is BANK String(4) when AccountType is CREDITCARD The Account Number is used to match the feed to a Xero Bank Account. The API will create a new Xero Bank Account if a match to an existing Xero Bank Account is not found. Only the last 4 digits must be supplied for Credit Card numbers. Must be included if AccountId is not specified.',
  ),
  'accountName?': type('string').describe(
    'The Account Name will be used for the creation of a new Xero Bank Account if a matching Xero Bank Account is not found.',
  ),
  'accountId?': type('string.uuid').describe(
    'Xero identifier for a bank account in Xero. Must be included if AccountNumber is not specified.',
  ),
  'accountType?': type("'BANK' | 'CREDITCARD'").describe(
    'High level bank account type - BANK CREDITCARD BANK encompasses all bank account types other than credit cards.',
  ),
  'currency?': CurrencyCodeSchema,
  'country?': CountryCodeSchema,
  'status?': type("'PENDING' | 'REJECTED'").describe('the current status of the feed connection'),
  'error?': ErrorSchema,
})

export type FeedConnection = typeof FeedConnectionSchema.infer

export const FeedConnectionsSchema = type({
  'pagination?': PaginationSchema,
  'items?': type(FeedConnectionSchema).array(),
})

export type FeedConnections = typeof FeedConnectionsSchema.infer

export const CreditDebitIndicatorSchema = type("'CREDIT' | 'DEBIT'").describe(
  'If the statement balances are credit or debit, the CreditDebitIndicator should be specified from the perspective of the Customer.',
)

export type CreditDebitIndicator = typeof CreditDebitIndicatorSchema.infer

export const StartBalanceSchema = type({
  'amount?': type('number').describe('decimal(19,4) unsigned Opening/closing balance amount.'),
  'creditDebitIndicator?': CreditDebitIndicatorSchema,
}).describe('The starting balance of the statement')

export type StartBalance = typeof StartBalanceSchema.infer

export const EndBalanceSchema = type({
  'amount?': 'number',
  'creditDebitIndicator?': CreditDebitIndicatorSchema,
}).describe(
  'The StartBalance plus all the Statement Line Amounts should be equal to the EndBalance Amount.',
)

export type EndBalance = typeof EndBalanceSchema.infer

export const StatementLineSchema = type({
  'postedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date that the transaction was processed or cleared as seen in internet banking ISO-8601 YYYY-MM-DD',
  ),
  'description?': type('string').describe('Transaction description'),
  'amount?': type('number').describe('Transaction amount'),
  'creditDebitIndicator?': CreditDebitIndicatorSchema,
  'transactionId?': type('string').describe(
    "Financial institute's internal transaction identifier. If provided this field is factored into duplicate detection.",
  ),
  'payeeName?': type('string').describe('Typically the merchant or payee name'),
  'reference?': type('string').describe('Optional field to enhance the Description'),
  'chequeNumber?': type('string').describe('The cheque/check number'),
  'transactionType?': type('string').describe('Descriptive transaction type'),
}).describe('the lines details for a statement')

export type StatementLine = typeof StatementLineSchema.infer

export const StatementLinesSchema = type(StatementLineSchema).array()

export type StatementLines = typeof StatementLinesSchema.infer

export const StatementSchema = type({
  'id?': type('string.uuid').describe('GUID used to identify the Statement.'),
  'feedConnectionId?': type('string.uuid').describe(
    'The Xero generated feed connection Id that identifies the Xero Bank Account Container into which the statement should be delivered. This is obtained by calling GET FeedConnections.',
  ),
  'status?': type("'PENDING' | 'REJECTED' | 'DELIVERED'").describe('Current status of statements'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Opening balance date (can be no older than one year from the current date) ISO-8601 YYYY-MM-DD',
  ),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Closing balance date ISO-8601 YYYY-MM-DD'),
  'startBalance?': StartBalanceSchema,
  'endBalance?': EndBalanceSchema,
  'statementLines?': StatementLinesSchema,
  'errors?': type(ErrorSchema).array(),
  'statementLineCount?': 'number.integer',
})

export type Statement = typeof StatementSchema.infer

export const StatementsSchema = type({
  'pagination?': PaginationSchema,
  'items?': type(StatementSchema).array(),
})

export type Statements = typeof StatementsSchema.infer

export const RequiredHeaderParamsSchema = type('string')
export const IdempotencyKeyParamsSchema = type('string')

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
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': FeedConnectionsSchema['~standard'] },
})

export const postFeedConnectionsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': FeedConnectionsSchema['~standard'] },
  response: { '~standard': FeedConnectionsSchema['~standard'] },
})

export const getFeedConnectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': FeedConnectionSchema['~standard'] },
})

export const postFeedConnectionsDeleteRequestsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': FeedConnectionsSchema['~standard'] },
  response: { '~standard': FeedConnectionsSchema['~standard'] },
})

export const getStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'xero-application-id?': 'string',
      'xero-user-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': StatementsSchema['~standard'] },
})

export const postStatementsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': StatementsSchema['~standard'] },
  response: { '~standard': StatementsSchema['~standard'] },
})

export const getStatementsStatementIdHandler = defineHandler({
  param: { '~standard': type({ statementId: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': StatementSchema['~standard'] },
})
