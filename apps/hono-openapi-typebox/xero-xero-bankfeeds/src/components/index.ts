import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PaginationSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number which specifies the set of records to retrieve. Example - https://api.xero.com/bankfeeds.xro/1.0/Statements?page=2 to get the second set of the records. When page value is not a number or a negative number, by default, the first set of records is returned.',
        examples: [1],
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Page size which specifies how many records per page will be returned (default 50). Example - https://api.xero.com/bankfeeds.xro/1.0/Statements?pageSize=100 to specify page size of 100.',
        examples: [10],
      }),
    ),
    pageCount: Type.Optional(
      Type.Integer({ description: 'Number of pages available', examples: [1] }),
    ),
    itemCount: Type.Optional(
      Type.Integer({ description: 'Number of items returned', examples: [2] }),
    ),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const CurrencyCodeSchema = Type.Union(
  [
    Type.Literal('AED'),
    Type.Literal('AFN'),
    Type.Literal('ALL'),
    Type.Literal('AMD'),
    Type.Literal('ANG'),
    Type.Literal('AOA'),
    Type.Literal('ARS'),
    Type.Literal('AUD'),
    Type.Literal('AWG'),
    Type.Literal('AZN'),
    Type.Literal('BAM'),
    Type.Literal('BBD'),
    Type.Literal('BDT'),
    Type.Literal('BGN'),
    Type.Literal('BHD'),
    Type.Literal('BIF'),
    Type.Literal('BMD'),
    Type.Literal('BND'),
    Type.Literal('BOB'),
    Type.Literal('BRL'),
    Type.Literal('BSD'),
    Type.Literal('BTN'),
    Type.Literal('BWP'),
    Type.Literal('BYN'),
    Type.Literal('BZD'),
    Type.Literal('CAD'),
    Type.Literal('CDF'),
    Type.Literal('CHF'),
    Type.Literal('CLP'),
    Type.Literal('CNY'),
    Type.Literal('COP'),
    Type.Literal('CRC'),
    Type.Literal('CUC'),
    Type.Literal('CUP'),
    Type.Literal('CVE'),
    Type.Literal('CZK'),
    Type.Literal('DJF'),
    Type.Literal('DKK'),
    Type.Literal('DOP'),
    Type.Literal('DZD'),
    Type.Literal('EGP'),
    Type.Literal('ERN'),
    Type.Literal('ETB'),
    Type.Literal('EUR'),
    Type.Literal('FJD'),
    Type.Literal('FKP'),
    Type.Literal('GBP'),
    Type.Literal('GEL'),
    Type.Literal('GGP'),
    Type.Literal('GHS'),
    Type.Literal('GIP'),
    Type.Literal('GMD'),
    Type.Literal('GNF'),
    Type.Literal('GTQ'),
    Type.Literal('GYD'),
    Type.Literal('HKD'),
    Type.Literal('HNL'),
    Type.Literal('HRK'),
    Type.Literal('HTG'),
    Type.Literal('HUF'),
    Type.Literal('IDR'),
    Type.Literal('ILS'),
    Type.Literal('IMP'),
    Type.Literal('INR'),
    Type.Literal('IQD'),
    Type.Literal('IRR'),
    Type.Literal('ISK'),
    Type.Literal('JEP'),
    Type.Literal('JMD'),
    Type.Literal('JOD'),
    Type.Literal('JPY'),
    Type.Literal('KES'),
    Type.Literal('KGS'),
    Type.Literal('KHR'),
    Type.Literal('KMF'),
    Type.Literal('KPW'),
    Type.Literal('KRW'),
    Type.Literal('KWD'),
    Type.Literal('KYD'),
    Type.Literal('KZT'),
    Type.Literal('LAK'),
    Type.Literal('LBP'),
    Type.Literal('LKR'),
    Type.Literal('LRD'),
    Type.Literal('LSL'),
    Type.Literal('LYD'),
    Type.Literal('MAD'),
    Type.Literal('MDL'),
    Type.Literal('MGA'),
    Type.Literal('MKD'),
    Type.Literal('MMK'),
    Type.Literal('MNT'),
    Type.Literal('MOP'),
    Type.Literal('MRU'),
    Type.Literal('MUR'),
    Type.Literal('MVR'),
    Type.Literal('MWK'),
    Type.Literal('MXN'),
    Type.Literal('MYR'),
    Type.Literal('MZN'),
    Type.Literal('NAD'),
    Type.Literal('NGN'),
    Type.Literal('NIO'),
    Type.Literal('NOK'),
    Type.Literal('NPR'),
    Type.Literal('NZD'),
    Type.Literal('OMR'),
    Type.Literal('PAB'),
    Type.Literal('PEN'),
    Type.Literal('PGK'),
    Type.Literal('PHP'),
    Type.Literal('PKR'),
    Type.Literal('PLN'),
    Type.Literal('PYG'),
    Type.Literal('QAR'),
    Type.Literal('RON'),
    Type.Literal('RSD'),
    Type.Literal('RUB'),
    Type.Literal('RWF'),
    Type.Literal('SAR'),
    Type.Literal('SBD'),
    Type.Literal('SCR'),
    Type.Literal('SDG'),
    Type.Literal('SEK'),
    Type.Literal('SGD'),
    Type.Literal('SHP'),
    Type.Literal('SLL'),
    Type.Literal('SOS'),
    Type.Literal('SPL'),
    Type.Literal('SRD'),
    Type.Literal('STN'),
    Type.Literal('SVC'),
    Type.Literal('SYP'),
    Type.Literal('SZL'),
    Type.Literal('THB'),
    Type.Literal('TJS'),
    Type.Literal('TMT'),
    Type.Literal('TND'),
    Type.Literal('TOP'),
    Type.Literal('TRY'),
    Type.Literal('TTD'),
    Type.Literal('TVD'),
    Type.Literal('TWD'),
    Type.Literal('TZS'),
    Type.Literal('UAH'),
    Type.Literal('UGX'),
    Type.Literal('USD'),
    Type.Literal('UYU'),
    Type.Literal('UZS'),
    Type.Literal('VEF'),
    Type.Literal('VND'),
    Type.Literal('VUV'),
    Type.Literal('WST'),
    Type.Literal('XAF'),
    Type.Literal('XCD'),
    Type.Literal('XDR'),
    Type.Literal('XOF'),
    Type.Literal('XPF'),
    Type.Literal('YER'),
    Type.Literal('ZAR'),
    Type.Literal('ZMW'),
    Type.Literal('ZMK'),
    Type.Literal('ZWD'),
  ],
  {
    ref: 'CurrencyCode',
    description: '3 letter alpha code for the ISO-4217 currency code, e.g. USD, AUD.',
    examples: ['AUD'],
  },
)

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const CountryCodeSchema = Type.Union(
  [
    Type.Literal('AD'),
    Type.Literal('AE'),
    Type.Literal('AF'),
    Type.Literal('AG'),
    Type.Literal('AI'),
    Type.Literal('AL'),
    Type.Literal('AM'),
    Type.Literal('AN'),
    Type.Literal('AO'),
    Type.Literal('AQ'),
    Type.Literal('AR'),
    Type.Literal('AS'),
    Type.Literal('AT'),
    Type.Literal('AU'),
    Type.Literal('AW'),
    Type.Literal('AZ'),
    Type.Literal('BA'),
    Type.Literal('BB'),
    Type.Literal('BD'),
    Type.Literal('BE'),
    Type.Literal('BF'),
    Type.Literal('BG'),
    Type.Literal('BH'),
    Type.Literal('BI'),
    Type.Literal('BJ'),
    Type.Literal('BL'),
    Type.Literal('BM'),
    Type.Literal('BN'),
    Type.Literal('BO'),
    Type.Literal('BR'),
    Type.Literal('BS'),
    Type.Literal('BT'),
    Type.Literal('BW'),
    Type.Literal('BY'),
    Type.Literal('BZ'),
    Type.Literal('CA'),
    Type.Literal('CC'),
    Type.Literal('CD'),
    Type.Literal('CF'),
    Type.Literal('CG'),
    Type.Literal('CH'),
    Type.Literal('CI'),
    Type.Literal('CK'),
    Type.Literal('CL'),
    Type.Literal('CM'),
    Type.Literal('CN'),
    Type.Literal('CO'),
    Type.Literal('CR'),
    Type.Literal('CU'),
    Type.Literal('CV'),
    Type.Literal('CW'),
    Type.Literal('CX'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('DE'),
    Type.Literal('DJ'),
    Type.Literal('DK'),
    Type.Literal('DM'),
    Type.Literal('DO'),
    Type.Literal('DZ'),
    Type.Literal('EC'),
    Type.Literal('EE'),
    Type.Literal('EG'),
    Type.Literal('EH'),
    Type.Literal('ER'),
    Type.Literal('ES'),
    Type.Literal('ET'),
    Type.Literal('FI'),
    Type.Literal('FJ'),
    Type.Literal('FK'),
    Type.Literal('FM'),
    Type.Literal('FO'),
    Type.Literal('FR'),
    Type.Literal('GA'),
    Type.Literal('GB'),
    Type.Literal('GD'),
    Type.Literal('GE'),
    Type.Literal('GG'),
    Type.Literal('GH'),
    Type.Literal('GI'),
    Type.Literal('GL'),
    Type.Literal('GM'),
    Type.Literal('GN'),
    Type.Literal('GQ'),
    Type.Literal('GR'),
    Type.Literal('GT'),
    Type.Literal('GU'),
    Type.Literal('GW'),
    Type.Literal('GY'),
    Type.Literal('HK'),
    Type.Literal('HN'),
    Type.Literal('HR'),
    Type.Literal('HT'),
    Type.Literal('HU'),
    Type.Literal('ID'),
    Type.Literal('IE'),
    Type.Literal('IL'),
    Type.Literal('IM'),
    Type.Literal('IN'),
    Type.Literal('IO'),
    Type.Literal('IQ'),
    Type.Literal('IR'),
    Type.Literal('IS'),
    Type.Literal('IT'),
    Type.Literal('JE'),
    Type.Literal('JM'),
    Type.Literal('JO'),
    Type.Literal('JP'),
    Type.Literal('KE'),
    Type.Literal('KG'),
    Type.Literal('KH'),
    Type.Literal('KI'),
    Type.Literal('KM'),
    Type.Literal('KN'),
    Type.Literal('KP'),
    Type.Literal('KR'),
    Type.Literal('KW'),
    Type.Literal('KY'),
    Type.Literal('KZ'),
    Type.Literal('LA'),
    Type.Literal('LB'),
    Type.Literal('LC'),
    Type.Literal('LI'),
    Type.Literal('LK'),
    Type.Literal('LR'),
    Type.Literal('LS'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('LV'),
    Type.Literal('LY'),
    Type.Literal('MA'),
    Type.Literal('MC'),
    Type.Literal('MD'),
    Type.Literal('ME'),
    Type.Literal('MF'),
    Type.Literal('MG'),
    Type.Literal('MH'),
    Type.Literal('MK'),
    Type.Literal('ML'),
    Type.Literal('MM'),
    Type.Literal('MN'),
    Type.Literal('MO'),
    Type.Literal('MP'),
    Type.Literal('MR'),
    Type.Literal('MS'),
    Type.Literal('MT'),
    Type.Literal('MU'),
    Type.Literal('MV'),
    Type.Literal('MW'),
    Type.Literal('MX'),
    Type.Literal('MY'),
    Type.Literal('MZ'),
    Type.Literal('NA'),
    Type.Literal('NC'),
    Type.Literal('NE'),
    Type.Literal('NG'),
    Type.Literal('NI'),
    Type.Literal('NL'),
    Type.Literal('NO'),
    Type.Literal('NP'),
    Type.Literal('NR'),
    Type.Literal('NU'),
    Type.Literal('NZ'),
    Type.Literal('OM'),
    Type.Literal('PA'),
    Type.Literal('PE'),
    Type.Literal('PF'),
    Type.Literal('PG'),
    Type.Literal('PH'),
    Type.Literal('PK'),
    Type.Literal('PL'),
    Type.Literal('PM'),
    Type.Literal('PN'),
    Type.Literal('PR'),
    Type.Literal('PS'),
    Type.Literal('PT'),
    Type.Literal('PW'),
    Type.Literal('PY'),
    Type.Literal('QA'),
    Type.Literal('RE'),
    Type.Literal('RO'),
    Type.Literal('RS'),
    Type.Literal('RU'),
    Type.Literal('RW'),
    Type.Literal('SA'),
    Type.Literal('SB'),
    Type.Literal('SC'),
    Type.Literal('SD'),
    Type.Literal('SE'),
    Type.Literal('SG'),
    Type.Literal('SH'),
    Type.Literal('SI'),
    Type.Literal('SJ'),
    Type.Literal('SK'),
    Type.Literal('SL'),
    Type.Literal('SM'),
    Type.Literal('SN'),
    Type.Literal('SO'),
    Type.Literal('SR'),
    Type.Literal('SS'),
    Type.Literal('ST'),
    Type.Literal('SV'),
    Type.Literal('SX'),
    Type.Literal('SY'),
    Type.Literal('SZ'),
    Type.Literal('TC'),
    Type.Literal('TD'),
    Type.Literal('TG'),
    Type.Literal('TH'),
    Type.Literal('TJ'),
    Type.Literal('TK'),
    Type.Literal('TL'),
    Type.Literal('TM'),
    Type.Literal('TN'),
    Type.Literal('TO'),
    Type.Literal('TR'),
    Type.Literal('TT'),
    Type.Literal('TV'),
    Type.Literal('TW'),
    Type.Literal('TZ'),
    Type.Literal('UA'),
    Type.Literal('UG'),
    Type.Literal('US'),
    Type.Literal('UY'),
    Type.Literal('UZ'),
    Type.Literal('VA'),
    Type.Literal('VC'),
    Type.Literal('VE'),
    Type.Literal('VG'),
    Type.Literal('VI'),
    Type.Literal('VN'),
    Type.Literal('VU'),
    Type.Literal('WF'),
    Type.Literal('WS'),
    Type.Literal('XK'),
    Type.Literal('YE'),
    Type.Literal('YT'),
    Type.Literal('ZA'),
    Type.Literal('ZM'),
    Type.Literal('ZW'),
  ],
  {
    ref: 'CountryCode',
    description:
      'ISO-3166 alpha-2 country code, e.g. US, AU This element is required only when the Application supports multi-region. Talk to your Partner Manager to confirm if this is the case.',
    examples: ['GB'],
  },
)

export type CountryCode = Static<typeof CountryCodeSchema>

export const ErrorSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        description: 'Human readable high level error description.',
        examples: ['Invalid Application'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The numeric HTTP Status Code, e.g. 404', examples: [403] }),
    ),
    detail: Type.Optional(
      Type.String({
        description: 'Human readable detailed error description.',
        examples: ['The application has not been configured to use these API endpoints.'],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('invalid-request'),
          Type.Literal('invalid-application'),
          Type.Literal('invalid-feed-connection'),
          Type.Literal('duplicate-statement'),
          Type.Literal('invalid-end-balance'),
          Type.Literal('invalid-start-and-end-date'),
          Type.Literal('invalid-start-date'),
          Type.Literal('internal-error'),
          Type.Literal('feed-already-connected-in-current-organisation'),
          Type.Literal('invalid-end-date'),
          Type.Literal('statement-not-found'),
          Type.Literal('feed-connected-in-different-organisation'),
          Type.Literal('feed-already-connected-in-different-organisation'),
          Type.Literal('bank-feed-not-found'),
          Type.Literal('invalid-country-specified'),
          Type.Literal('invalid-organisation-bank-feeds'),
          Type.Literal('invalid-organisation-multi-currency'),
          Type.Literal('invalid-feed-connection-for-organisation'),
          Type.Literal('invalid-user-role'),
          Type.Literal('account-not-valid'),
          Type.Literal('feed-not-found-or-already-deleted'),
        ],
        { description: 'Identifies the type of error.', examples: ['invalid-application'] },
      ),
    ),
  },
  {
    ref: 'Error',
    description:
      'On error, the API consumer will receive an HTTP response with a HTTP Status Code of 4xx or 5xx and a Content-Type of application/problem+json.',
  },
)

export type Error = Static<typeof ErrorSchema>

export const FeedConnectionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'GUID used to identify the Account.',
        examples: ['0d3cf8d-95dc-4466-8dc0-47e6d1197e28'],
      }),
    ),
    accountToken: Type.Optional(
      Type.String({
        description:
          'This account identifier is generated by the financial institute (FI). This must be unique for your financial institute.',
        examples: ['10000123'],
      }),
    ),
    accountNumber: Type.Optional(
      Type.String({
        description:
          'String(40) when AccountType is BANK String(4) when AccountType is CREDITCARD The Account Number is used to match the feed to a Xero Bank Account. The API will create a new Xero Bank Account if a match to an existing Xero Bank Account is not found. Only the last 4 digits must be supplied for Credit Card numbers. Must be included if AccountId is not specified.',
        examples: ['3809087654321500'],
      }),
    ),
    accountName: Type.Optional(
      Type.String({
        description:
          'The Account Name will be used for the creation of a new Xero Bank Account if a matching Xero Bank Account is not found.',
        examples: ["Joe's Savings Account"],
      }),
    ),
    accountId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Xero identifier for a bank account in Xero. Must be included if AccountNumber is not specified.',
        examples: ['079a88ea-276d-41fb-a1f1-366ef3e22921'],
      }),
    ),
    accountType: Type.Optional(
      Type.Union([Type.Literal('BANK'), Type.Literal('CREDITCARD')], {
        description:
          'High level bank account type - BANK CREDITCARD BANK encompasses all bank account types other than credit cards.',
        examples: ['BANK'],
      }),
    ),
    currency: Type.Optional(CurrencyCodeSchema),
    country: Type.Optional(CountryCodeSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('PENDING'), Type.Literal('REJECTED')], {
        description: 'the current status of the feed connection',
        examples: ['REJECTED'],
      }),
    ),
    error: Type.Optional(ErrorSchema),
  },
  {
    ref: 'FeedConnection',
    externalDocs: {
      url: 'https://developer.xero.com/documentation/bank-feeds-api/feed-connections',
    },
  },
)

export type FeedConnection = Static<typeof FeedConnectionSchema>

export const FeedConnectionsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    items: Type.Optional(Type.Array(FeedConnectionSchema)),
  },
  {
    ref: 'FeedConnections',
    externalDocs: {
      url: 'https://developer.xero.com/documentation/bank-feeds-api/feed-connections',
    },
  },
)

export type FeedConnections = Static<typeof FeedConnectionsSchema>

export const CreditDebitIndicatorSchema = Type.Union(
  [Type.Literal('CREDIT'), Type.Literal('DEBIT')],
  {
    ref: 'CreditDebitIndicator',
    description:
      'If the statement balances are credit or debit, the CreditDebitIndicator should be specified from the perspective of the Customer.',
  },
)

export type CreditDebitIndicator = Static<typeof CreditDebitIndicatorSchema>

export const StartBalanceSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({
        description: 'decimal(19,4) unsigned Opening/closing balance amount.',
        examples: ['9.0000'],
      }),
    ),
    creditDebitIndicator: Type.Optional(CreditDebitIndicatorSchema),
  },
  { ref: 'StartBalance', description: 'The starting balance of the statement' },
)

export type StartBalance = Static<typeof StartBalanceSchema>

export const EndBalanceSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ examples: ['10.1340'] })),
    creditDebitIndicator: Type.Optional(CreditDebitIndicatorSchema),
  },
  {
    ref: 'EndBalance',
    description:
      'The StartBalance plus all the Statement Line Amounts should be equal to the EndBalance Amount.',
  },
)

export type EndBalance = Static<typeof EndBalanceSchema>

export const StatementLineSchema = Type.Object(
  {
    postedDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date that the transaction was processed or cleared as seen in internet banking ISO-8601 YYYY-MM-DD',
        examples: ['2018-06-10'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Transaction description',
        examples: ['Description for statement line 2'],
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'Transaction amount', examples: ['5.00'] })),
    creditDebitIndicator: Type.Optional(CreditDebitIndicatorSchema),
    transactionId: Type.Optional(
      Type.String({
        description:
          "Financial institute's internal transaction identifier. If provided this field is factored into duplicate detection.",
        examples: ['transaction-id-2'],
      }),
    ),
    payeeName: Type.Optional(
      Type.String({
        description: 'Typically the merchant or payee name',
        examples: ['Payee name for statement line 2'],
      }),
    ),
    reference: Type.Optional(
      Type.String({
        description: 'Optional field to enhance the Description',
        examples: ['Reference for statement line 2'],
      }),
    ),
    chequeNumber: Type.Optional(
      Type.String({ description: 'The cheque/check number', examples: ['021'] }),
    ),
    transactionType: Type.Optional(
      Type.String({ description: 'Descriptive transaction type', examples: ['Refund'] }),
    ),
  },
  { ref: 'StatementLine', description: 'the lines details for a statement' },
)

export type StatementLine = Static<typeof StatementLineSchema>

export const StatementLinesSchema = Type.Array(StatementLineSchema, { ref: 'StatementLines' })

export type StatementLines = Static<typeof StatementLinesSchema>

export const StatementSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'GUID used to identify the Statement.',
        examples: ['ba4f3127-5e46-427d-80ea-dea2fcd26afe'],
      }),
    ),
    feedConnectionId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The Xero generated feed connection Id that identifies the Xero Bank Account Container into which the statement should be delivered. This is obtained by calling GET FeedConnections.',
        examples: ['87cb0dc8-fa32-409c-b622-19f8de8dcc83'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('PENDING'), Type.Literal('REJECTED'), Type.Literal('DELIVERED')], {
        description: 'Current status of statements',
        examples: ['PENDING'],
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Opening balance date (can be no older than one year from the current date) ISO-8601 YYYY-MM-DD',
        examples: ['2018-07-27'],
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Closing balance date ISO-8601 YYYY-MM-DD',
        examples: ['2018-07-27'],
      }),
    ),
    startBalance: Type.Optional(StartBalanceSchema),
    endBalance: Type.Optional(EndBalanceSchema),
    statementLines: Type.Optional(StatementLinesSchema),
    errors: Type.Optional(Type.Array(ErrorSchema)),
    statementLineCount: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'Statement' },
)

export type Statement = Static<typeof StatementSchema>

export const StatementsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    items: Type.Optional(Type.Array(StatementSchema)),
  },
  {
    ref: 'Statements',
    externalDocs: { url: 'https://developer.xero.com/documentation/bank-feeds-api/statements' },
  },
)

export type Statements = Static<typeof StatementsSchema>

export const RequiredHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdempotencyKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
