import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PaginationSchema = v.partial(
  v.object({
    page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Page number which specifies the set of records to retrieve. Example - https://api.xero.com/bankfeeds.xro/1.0/Statements?page=2 to get the second set of the records. When page value is not a number or a negative number, by default, the first set of records is returned.',
      ),
      v.metadata({ examples: [1] }),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Page size which specifies how many records per page will be returned (default 50). Example - https://api.xero.com/bankfeeds.xro/1.0/Statements?pageSize=100 to specify page size of 100.',
      ),
      v.metadata({ examples: [10] }),
    ),
    pageCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of pages available'),
      v.metadata({ examples: [1] }),
    ),
    itemCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of items returned'),
      v.metadata({ examples: [2] }),
    ),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const CurrencyCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.'),
  v.metadata({ examples: ['AUD'] }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const CountryCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'ISO-3166 alpha-2 country code, e.g. US, AU This element is required only when the Application supports multi-region. Talk to your Partner Manager to confirm if this is the case.',
  ),
  v.metadata({ examples: ['GB'] }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.string(),
        v.description('Human readable high level error description.'),
        v.metadata({ examples: ['Invalid Application'] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The numeric HTTP Status Code, e.g. 404'),
        v.metadata({ examples: [403] }),
      ),
      detail: v.pipe(
        v.string(),
        v.description('Human readable detailed error description.'),
        v.metadata({
          examples: ['The application has not been configured to use these API endpoints.'],
        }),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Identifies the type of error.'),
        v.metadata({ examples: ['invalid-application'] }),
      ),
    }),
  ),
  v.description(
    'On error, the API consumer will receive an HTTP response with a HTTP Status Code of 4xx or 5xx and a Content-Type of application/problem+json.',
  ),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FeedConnectionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('GUID used to identify the Account.'),
        v.metadata({ examples: ['0d3cf8d-95dc-4466-8dc0-47e6d1197e28'] }),
      ),
      accountToken: v.pipe(
        v.string(),
        v.description(
          'This account identifier is generated by the financial institute (FI). This must be unique for your financial institute.',
        ),
        v.metadata({ examples: ['10000123'] }),
      ),
      accountNumber: v.pipe(
        v.string(),
        v.description(
          'String(40) when AccountType is BANK String(4) when AccountType is CREDITCARD The Account Number is used to match the feed to a Xero Bank Account. The API will create a new Xero Bank Account if a match to an existing Xero Bank Account is not found. Only the last 4 digits must be supplied for Credit Card numbers. Must be included if AccountId is not specified.',
        ),
        v.metadata({ examples: ['3809087654321500'] }),
      ),
      accountName: v.pipe(
        v.string(),
        v.description(
          'The Account Name will be used for the creation of a new Xero Bank Account if a matching Xero Bank Account is not found.',
        ),
        v.metadata({ examples: ["Joe's Savings Account"] }),
      ),
      accountId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Xero identifier for a bank account in Xero. Must be included if AccountNumber is not specified.',
        ),
        v.metadata({ examples: ['079a88ea-276d-41fb-a1f1-366ef3e22921'] }),
      ),
      accountType: v.pipe(
        v.picklist(['BANK', 'CREDITCARD']),
        v.description(
          'High level bank account type - BANK CREDITCARD BANK encompasses all bank account types other than credit cards.',
        ),
        v.metadata({ examples: ['BANK'] }),
      ),
      currency: CurrencyCodeSchema,
      country: CountryCodeSchema,
      status: v.pipe(
        v.picklist(['PENDING', 'REJECTED']),
        v.description('the current status of the feed connection'),
        v.metadata({ examples: ['REJECTED'] }),
      ),
      error: ErrorSchema,
    }),
  ),
  v.metadata({
    externalDocs: {
      url: 'https://developer.xero.com/documentation/bank-feeds-api/feed-connections',
    },
  }),
)

export type FeedConnection = v.InferOutput<typeof FeedConnectionSchema>

export const FeedConnectionsSchema = v.pipe(
  v.partial(v.object({ pagination: PaginationSchema, items: v.array(FeedConnectionSchema) })),
  v.metadata({
    externalDocs: {
      url: 'https://developer.xero.com/documentation/bank-feeds-api/feed-connections',
    },
  }),
)

export type FeedConnections = v.InferOutput<typeof FeedConnectionsSchema>

export const CreditDebitIndicatorSchema = v.pipe(
  v.picklist(['CREDIT', 'DEBIT']),
  v.description(
    'If the statement balances are credit or debit, the CreditDebitIndicator should be specified from the perspective of the Customer.',
  ),
)

export type CreditDebitIndicator = v.InferOutput<typeof CreditDebitIndicatorSchema>

export const StartBalanceSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.number(),
        v.description('decimal(19,4) unsigned Opening/closing balance amount.'),
        v.metadata({ examples: ['9.0000'] }),
      ),
      creditDebitIndicator: CreditDebitIndicatorSchema,
    }),
  ),
  v.description('The starting balance of the statement'),
)

export type StartBalance = v.InferOutput<typeof StartBalanceSchema>

export const EndBalanceSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.number(), v.metadata({ examples: ['10.1340'] })),
      creditDebitIndicator: CreditDebitIndicatorSchema,
    }),
  ),
  v.description(
    'The StartBalance plus all the Statement Line Amounts should be equal to the EndBalance Amount.',
  ),
)

export type EndBalance = v.InferOutput<typeof EndBalanceSchema>

export const StatementLineSchema = v.pipe(
  v.partial(
    v.object({
      postedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date that the transaction was processed or cleared as seen in internet banking ISO-8601 YYYY-MM-DD',
        ),
        v.metadata({ examples: ['2018-06-10'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Transaction description'),
        v.metadata({ examples: ['Description for statement line 2'] }),
      ),
      amount: v.pipe(
        v.number(),
        v.description('Transaction amount'),
        v.metadata({ examples: ['5.00'] }),
      ),
      creditDebitIndicator: CreditDebitIndicatorSchema,
      transactionId: v.pipe(
        v.string(),
        v.description(
          "Financial institute's internal transaction identifier. If provided this field is factored into duplicate detection.",
        ),
        v.metadata({ examples: ['transaction-id-2'] }),
      ),
      payeeName: v.pipe(
        v.string(),
        v.description('Typically the merchant or payee name'),
        v.metadata({ examples: ['Payee name for statement line 2'] }),
      ),
      reference: v.pipe(
        v.string(),
        v.description('Optional field to enhance the Description'),
        v.metadata({ examples: ['Reference for statement line 2'] }),
      ),
      chequeNumber: v.pipe(
        v.string(),
        v.description('The cheque/check number'),
        v.metadata({ examples: ['021'] }),
      ),
      transactionType: v.pipe(
        v.string(),
        v.description('Descriptive transaction type'),
        v.metadata({ examples: ['Refund'] }),
      ),
    }),
  ),
  v.description('the lines details for a statement'),
)

export type StatementLine = v.InferOutput<typeof StatementLineSchema>

export const StatementLinesSchema = v.array(StatementLineSchema)

export type StatementLines = v.InferOutput<typeof StatementLinesSchema>

export const StatementSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('GUID used to identify the Statement.'),
      v.metadata({ examples: ['ba4f3127-5e46-427d-80ea-dea2fcd26afe'] }),
    ),
    feedConnectionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The Xero generated feed connection Id that identifies the Xero Bank Account Container into which the statement should be delivered. This is obtained by calling GET FeedConnections.',
      ),
      v.metadata({ examples: ['87cb0dc8-fa32-409c-b622-19f8de8dcc83'] }),
    ),
    status: v.pipe(
      v.picklist(['PENDING', 'REJECTED', 'DELIVERED']),
      v.description('Current status of statements'),
      v.metadata({ examples: ['PENDING'] }),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Opening balance date (can be no older than one year from the current date) ISO-8601 YYYY-MM-DD',
      ),
      v.metadata({ examples: ['2018-07-27'] }),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Closing balance date ISO-8601 YYYY-MM-DD'),
      v.metadata({ examples: ['2018-07-27'] }),
    ),
    startBalance: StartBalanceSchema,
    endBalance: EndBalanceSchema,
    statementLines: StatementLinesSchema,
    errors: v.array(ErrorSchema),
    statementLineCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  }),
)

export type Statement = v.InferOutput<typeof StatementSchema>

export const StatementsSchema = v.pipe(
  v.partial(v.object({ pagination: PaginationSchema, items: v.array(StatementSchema) })),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/bank-feeds-api/statements' },
  }),
)

export type Statements = v.InferOutput<typeof StatementsSchema>

export const RequiredHeaderParamsSchema = v.string()
export const IdempotencyKeyParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', examples: [1] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      pageSize: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', examples: [100] }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [100] }),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: FeedConnectionsSchema,
})

export const postFeedConnectionsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: FeedConnectionsSchema,
  response: FeedConnectionsSchema,
})

export const getFeedConnectionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: FeedConnectionSchema,
})

export const postFeedConnectionsDeleteRequestsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: FeedConnectionsSchema,
  response: FeedConnectionsSchema,
})

export const getStatementsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'xero-application-id': v.optional(v.string(), '00000000-0000-0000-0000-0000000010000'),
    'xero-user-id': v.optional(v.string(), '00000000-0000-0000-0000-0000030000000'),
  }),
  response: StatementsSchema,
})

export const postStatementsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: StatementsSchema,
  response: StatementsSchema,
})

export const getStatementsStatementIdHandler = defineHandler({
  param: v.object({
    statementId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: StatementSchema,
})
