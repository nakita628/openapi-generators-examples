import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProcessorAuthGetRequestSchema,
  ProcessorAuthGetResponseSchema,
  ProcessorAccountGetRequestSchema,
  ProcessorAccountGetResponseSchema,
  ProcessorInvestmentsHoldingsGetRequestSchema,
  ProcessorInvestmentsHoldingsGetResponseSchema,
  ProcessorInvestmentsAuthGetRequestSchema,
  ProcessorInvestmentsAuthGetResponseSchema,
  ProcessorTransactionsGetRequestSchema,
  ProcessorTransactionsGetResponseSchema,
  ProcessorTransactionsSyncRequestSchema,
  ProcessorTransactionsSyncResponseSchema,
  ProcessorTransactionsRefreshRequestSchema,
  ProcessorTransactionsRefreshResponseSchema,
  ProcessorTransactionsRecurringGetRequestSchema,
  ProcessorTransactionsRecurringGetResponseSchema,
  ProcessorBankTransferCreateRequestSchema,
  ProcessorBankTransferCreateResponseSchema,
  ProcessorLiabilitiesGetRequestSchema,
  ProcessorLiabilitiesGetResponseSchema,
  ProcessorIdentityGetRequestSchema,
  ProcessorIdentityGetResponseSchema,
  ProcessorIdentityMatchRequestSchema,
  ProcessorIdentityMatchResponseSchema,
  ProcessorBalanceGetRequestSchema,
  ProcessorBalanceGetResponseSchema,
  ProcessorInvestmentsTransactionsGetRequestSchema,
  ProcessorInvestmentsTransactionsGetResponseSchema,
  ProcessorTokenCreateRequestSchema,
  ProcessorTokenCreateResponseSchema,
  ProcessorTokenPermissionsSetRequestSchema,
  ProcessorTokenPermissionsSetResponseSchema,
  ProcessorTokenPermissionsGetRequestSchema,
  ProcessorTokenPermissionsGetResponseSchema,
  ProcessorTokenWebhookUpdateRequestSchema,
  ProcessorTokenWebhookUpdateResponseSchema,
  ProcessorStripeBankAccountTokenCreateRequestSchema,
  ProcessorStripeBankAccountTokenCreateResponseSchema,
  ProcessorApexProcessorTokenCreateRequestSchema,
  PlaidErrorSchema,
  ProcessorSignalEvaluateRequestSchema,
  ProcessorSignalEvaluateResponseSchema,
  ProcessorSignalDecisionReportRequestSchema,
  ProcessorSignalDecisionReportResponseSchema,
  ProcessorSignalReturnReportRequestSchema,
  ProcessorSignalReturnReportResponseSchema,
  ProcessorSignalPrepareRequestSchema,
  ProcessorSignalPrepareResponseSchema,
} from '../components'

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

export const processorHandler = new Hono()
  .post(
    '/processor/auth/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve Auth data',
      externalDocs: { url: '/api/processor-partners/#processorauthget' },
      operationId: 'processorAuthGet',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorAuthGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                      apy: 0,
                      balances: {
                        available: 100,
                        current: 110,
                        iso_currency_code: 'USD',
                        limit: null,
                        unofficial_currency_code: null,
                      },
                      mask: '0000',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Checking',
                      subtype: 'checking',
                      type: 'depository',
                    },
                    numbers: {
                      ach: {
                        account: '9900009606',
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        is_tokenized_account_number: false,
                        routing: '011401533',
                        wire_routing: '021000021',
                      },
                      eft: {
                        account: '111122223333',
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        institution: '021',
                        branch: '01140',
                      },
                      international: {
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        bic: 'NWBKGB21',
                        iban: 'GB29NWBK60161331926819',
                      },
                      bacs: {
                        account: '31926819',
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        sort_code: '601613',
                      },
                    },
                    request_id: '1zlMf',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "The `/processor/auth/get` endpoint returns the bank account and bank identification number (such as the routing number, for US accounts), for a checking, savings, or cash management account that''s associated with a given `processor_token`. The endpoint also returns high-level account data and balances when available.\n\nVersioning note: API versions 2019-05-29 and earlier use a different schema for the `numbers` object returned by this endpoint. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2020-09-14).\n",
    }),
    validator('json', toStandardSchemaV1(ProcessorAuthGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/account/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve the account associated with a processor token',
      externalDocs: { url: '/api/processor-partners/#processoraccountget' },
      operationId: 'processorAccountGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorAccountGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'QKKzevvp33HxPWpoqn6rI13BxW4awNSjnw4xv',
                      apy: 0,
                      balances: {
                        available: 100,
                        current: 110,
                        limit: null,
                        iso_currency_code: 'USD',
                        unofficial_currency_code: null,
                      },
                      mask: '0000',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Checking',
                      subtype: 'checking',
                      type: 'depository',
                    },
                    institution_id: 'ins_109508',
                    request_id: '1zlMf',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'This endpoint returns the account associated with a given processor token.\n\nThis endpoint retrieves cached information, rather than extracting fresh information from the institution. As a result, the account balance returned may not be up-to-date; for real-time balance information, use `/processor/balance/get` instead. Note that some information is nullable.\n',
    }),
    validator('json', toStandardSchemaV1(ProcessorAccountGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/investments/holdings/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve Investment Holdings',
      externalDocs: { url: '/api/processor-partners/#processorinvestmentsholdingsget' },
      operationId: 'processorInvestmentsHoldingsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorInvestmentsHoldingsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'JqMLm4rJwpF6gMPJwBqdh9ZjjPvvpDcb7kDK1',
                      apy: null,
                      balances: {
                        available: null,
                        current: 110.01,
                        iso_currency_code: 'USD',
                        limit: null,
                        margin_loan_amount: null,
                        unofficial_currency_code: null,
                      },
                      mask: '5555',
                      name: 'Plaid IRA',
                      official_name: null,
                      subtype: 'ira',
                      type: 'investment',
                    },
                    holdings: [
                      {
                        account_id: 'JqMLm4rJwpF6gMPJwBqdh9ZjjPvvpDcb7kDK1',
                        cost_basis: 0.01,
                        institution_price: 1,
                        institution_price_as_of: '2021-04-13',
                        institution_price_datetime: null,
                        institution_value: 0.01,
                        iso_currency_code: 'USD',
                        quantity: 0.01,
                        security_id: 'd6ePmbPxgWCWmMVv66q9iPV94n91vMtov5Are',
                        unofficial_currency_code: null,
                        vested_quantity: null,
                        vested_value: null,
                        tax_lots: [],
                      },
                      {
                        account_id: 'JqMLm4rJwpF6gMPJwBqdh9ZjjPvvpDcb7kDK1',
                        cost_basis: 100,
                        institution_price: 0.011,
                        institution_price_as_of: '2021-04-13',
                        institution_price_datetime: null,
                        institution_value: 110,
                        iso_currency_code: 'USD',
                        quantity: 10000,
                        security_id: '8E4L9XLl6MudjEpwPAAgivmdZRdBPJuvMPlPb',
                        unofficial_currency_code: null,
                        vested_quantity: null,
                        vested_value: null,
                        tax_lots: [],
                      },
                    ],
                    securities: [
                      {
                        close_price: 0.011,
                        close_price_as_of: '2021-04-13',
                        cusip: null,
                        institution_id: null,
                        institution_security_id: null,
                        is_cash_equivalent: false,
                        isin: null,
                        iso_currency_code: 'USD',
                        name: "Nflx Feb 01'18 $355 Call",
                        proxy_security_id: null,
                        security_id: '8E4L9XLl6MudjEpwPAAgivmdZRdBPJuvMPlPb',
                        sedol: null,
                        ticker_symbol: 'NFLX180201C00355000',
                        type: 'derivative',
                        subtype: 'option',
                        unofficial_currency_code: null,
                        update_datetime: null,
                        market_identifier_code: 'XNAS',
                        sector: 'Technology Services',
                        industry: 'Internet Software or Services',
                        cfi_code: 'OCASPS',
                        figi: null,
                        option_contract: {
                          contract_type: 'call',
                          expiration_date: '2018-02-01',
                          strike_price: 355,
                          underlying_security_ticker: 'NFLX',
                        },
                        fixed_income: null,
                      },
                      {
                        close_price: 1,
                        close_price_as_of: null,
                        cusip: null,
                        institution_id: null,
                        institution_security_id: null,
                        is_cash_equivalent: true,
                        isin: null,
                        iso_currency_code: 'USD',
                        name: 'U S Dollar',
                        proxy_security_id: null,
                        security_id: 'd6ePmbPxgWCWmMVv66q9iPV94n91vMtov5Are',
                        sedol: null,
                        ticker_symbol: 'USD',
                        type: 'cash',
                        subtype: 'cash',
                        unofficial_currency_code: null,
                        update_datetime: null,
                        market_identifier_code: null,
                        sector: null,
                        industry: null,
                        cfi_code: null,
                        figi: null,
                        option_contract: null,
                        fixed_income: null,
                      },
                    ],
                    request_id: '24MxmGFZz89Xg2f',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'This endpoint returns the stock position data of the account associated with a given processor token.\n',
    }),
    validator('json', toStandardSchemaV1(ProcessorInvestmentsHoldingsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/investments/auth/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get investment account authentication data',
      description:
        'The `/processor/investments/auth/get` endpoint allows you to retrieve information about the account\nauthorized by a processor token, including account numbers, account owners, holdings, and data provenance information.\n\nTo receive Investments Auth webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.\n',
      externalDocs: { url: '/api/processor-partners/#processorinvestmentsauthget' },
      operationId: 'processorInvestmentsAuthGet',
      responses: {
        '200': {
          description: 'success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorInvestmentsAuthGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'xlP8npRxwgCj48LQbjxWipkeL3gbyXf64knoy',
                      apy: null,
                      balances: {
                        available: null,
                        current: 415.57,
                        iso_currency_code: 'USD',
                        limit: null,
                        margin_loan_amount: null,
                        unofficial_currency_code: null,
                      },
                      mask: '5555',
                      name: 'Plaid IRA',
                      official_name: null,
                      subtype: 'ira',
                      type: 'investment',
                    },
                    owners: [
                      {
                        account_id: 'xlP8npRxwgCj48LQbjxWipkeL3gbyXf64knoy',
                        names: ['Alberta Bobbeth Charleson'],
                      },
                    ],
                    numbers: {
                      acats: [
                        {
                          account: 'TR5555',
                          account_id: 'xlP8npRxwgCj48LQbjxWipkeL3gbyXf64knoy',
                          dtc_numbers: ['1111', '2222', '3333'],
                        },
                      ],
                    },
                    holdings: [
                      {
                        account_id: 'xlP8npRxwgCj48LQbjxWipkeL3gbyXf64knoy',
                        cost_basis: 100,
                        institution_price: 0.011,
                        institution_price_as_of: '2021-05-25',
                        institution_price_datetime: null,
                        institution_value: 110,
                        iso_currency_code: 'USD',
                        quantity: 10000,
                        security_id: '8E4L9XLl6MudjEpwPAAgivmdZRdBPJuvMPlPb',
                        unofficial_currency_code: null,
                        vested_quantity: null,
                        vested_value: null,
                        tax_lots: [],
                      },
                      {
                        account_id: 'xlP8npRxwgCj48LQbjxWipkeL3gbyXf64knoy',
                        cost_basis: 200,
                        institution_price: 42.15,
                        institution_price_as_of: '2021-05-25',
                        institution_price_datetime: null,
                        institution_value: 210.75,
                        iso_currency_code: 'USD',
                        quantity: 5,
                        security_id: 'abJamDazkgfvBkVGgnnLUWXoxnomp5up8llg4',
                        unofficial_currency_code: null,
                        vested_quantity: null,
                        vested_value: null,
                        tax_lots: [],
                      },
                    ],
                    securities: [
                      {
                        close_price: 0.011,
                        close_price_as_of: null,
                        cusip: null,
                        cfi_code: 'OCASPS',
                        figi: null,
                        industry: null,
                        institution_id: null,
                        institution_security_id: null,
                        is_cash_equivalent: false,
                        isin: null,
                        iso_currency_code: 'USD',
                        market_identifier_code: null,
                        name: "Nflx Feb 01'18 $355 Call",
                        option_contract: null,
                        fixed_income: null,
                        proxy_security_id: null,
                        sector: null,
                        security_id: '8E4L9XLl6MudjEpwPAAgivmdZRdBPJuvMPlPb',
                        sedol: null,
                        ticker_symbol: 'NFLX180201C00355000',
                        type: 'derivative',
                        subtype: 'option',
                        unofficial_currency_code: null,
                        update_datetime: null,
                      },
                      {
                        close_price: 42.15,
                        close_price_as_of: null,
                        cusip: null,
                        cfi_code: 'CEOIES',
                        figi: null,
                        fixed_income: null,
                        industry: null,
                        institution_id: null,
                        institution_security_id: null,
                        is_cash_equivalent: false,
                        isin: null,
                        iso_currency_code: 'USD',
                        market_identifier_code: null,
                        name: 'iShares Inc MSCI Brazil',
                        option_contract: null,
                        proxy_security_id: null,
                        sector: null,
                        security_id: 'abJamDazkgfvBkVGgnnLUWXoxnomp5up8llg4',
                        sedol: null,
                        ticker_symbol: 'EWZ',
                        type: 'etf',
                        subtype: 'etf',
                        unofficial_currency_code: null,
                        update_datetime: null,
                      },
                    ],
                    data_sources: {
                      numbers: 'INSTITUTION',
                      owners: 'INSTITUTION',
                      holdings: 'INSTITUTION',
                    },
                    request_id: 'm8MDnv9okwxFNBV',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ProcessorInvestmentsAuthGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/investments/transactions/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get investment transactions data',
      externalDocs: { url: '/api/processor-partners/#processorinvestmentstransactionsget' },
      operationId: 'processorInvestmentsTransactionsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ProcessorInvestmentsTransactionsGetResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'rz99ex9ZQotvnjXdgQLEsR81e3ArPgulVWjGj',
                      apy: null,
                      balances: {
                        available: null,
                        current: 23631.9805,
                        iso_currency_code: 'USD',
                        limit: null,
                        margin_loan_amount: null,
                        unofficial_currency_code: null,
                      },
                      mask: '6666',
                      name: 'Plaid 401k',
                      official_name: null,
                      subtype: '401k',
                      type: 'investment',
                    },
                    investment_transactions: [
                      {
                        account_id: 'rz99ex9ZQotvnjXdgQLEsR81e3ArPgulVWjGj',
                        amount: -8.72,
                        cancel_transaction_id: null,
                        date: '2020-05-29',
                        transaction_datetime: null,
                        fees: 0,
                        investment_transaction_id: 'oq99Pz97joHQem4BNjXECev1E4B6L6sRzwANW',
                        iso_currency_code: 'USD',
                        name: 'INCOME DIV DIVIDEND RECEIVED',
                        price: 0,
                        quantity: 0,
                        security_id: 'eW4jmnjd6AtjxXVrjmj6SX1dNEdZp3Cy8RnRQ',
                        subtype: 'dividend',
                        type: 'cash',
                        unofficial_currency_code: null,
                      },
                      {
                        account_id: 'rz99ex9ZQotvnjXdgQLEsR81e3ArPgulVWjGj',
                        amount: -1289.01,
                        cancel_transaction_id: null,
                        date: '2020-05-28',
                        transaction_datetime: '2020-05-28T15:10:09Z',
                        fees: 7.99,
                        investment_transaction_id: 'pK99jB9e7mtwjA435GpVuMvmWQKVbVFLWme57',
                        iso_currency_code: 'USD',
                        name: 'SELL Matthews Pacific Tiger Fund Insti Class',
                        price: 27.53,
                        quantity: -47.74104242992852,
                        security_id: 'JDdP7XPMklt5vwPmDN45t3KAoWAPmjtpaW7DP',
                        subtype: 'sell',
                        type: 'sell',
                        unofficial_currency_code: null,
                      },
                    ],
                    request_id: 'iv4q3ZlytOOthkv',
                    securities: [
                      {
                        close_price: 27,
                        close_price_as_of: null,
                        cusip: '577130834',
                        institution_id: null,
                        institution_security_id: null,
                        is_cash_equivalent: false,
                        isin: 'US5771308344',
                        iso_currency_code: 'USD',
                        name: 'Matthews Pacific Tiger Fund Insti Class',
                        proxy_security_id: null,
                        security_id: 'JDdP7XPMklt5vwPmDN45t3KAoWAPmjtpaW7DP',
                        sedol: null,
                        ticker_symbol: 'MIPTX',
                        type: 'mutual fund',
                        subtype: 'mutual fund',
                        unofficial_currency_code: null,
                        update_datetime: null,
                        market_identifier_code: 'XNAS',
                        sector: 'Miscellaneous',
                        industry: 'Investment Trusts or Mutual Funds',
                        cfi_code: 'CIOGES',
                        figi: null,
                        option_contract: null,
                        fixed_income: null,
                      },
                      {
                        close_price: 34.73,
                        close_price_as_of: null,
                        cusip: '84470P109',
                        institution_id: null,
                        institution_security_id: null,
                        is_cash_equivalent: false,
                        isin: 'US84470P1093',
                        iso_currency_code: 'USD',
                        name: 'Southside Bancshares Inc.',
                        proxy_security_id: null,
                        security_id: 'eW4jmnjd6AtjxXVrjmj6SX1dNEdZp3Cy8RnRQ',
                        sedol: null,
                        ticker_symbol: 'SBSI',
                        type: 'equity',
                        subtype: 'common stock',
                        unofficial_currency_code: null,
                        update_datetime: null,
                        market_identifier_code: 'XNAS',
                        sector: 'Finance',
                        industry: 'Regional Banks',
                        cfi_code: 'ESVUFR',
                        figi: null,
                        option_contract: null,
                        fixed_income: null,
                      },
                    ],
                    total_investment_transactions: 2,
                  },
                },
              },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        'The `/processor/investments/transactions/get` endpoint allows developers to retrieve up to 24 months of user-authorized transaction data for the investment account associated with the processor token.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.\n\nDue to the potentially large number of investment transactions associated with the account, results are paginated. Manipulate the count and offset parameters in conjunction with the `total_investment_transactions` response body field to fetch all available investment transactions.\n\nNote that Investments does not have a webhook to indicate when initial transaction data has loaded (unless you use the `async_update` option). Instead, if transactions data is not ready when `/processor/investments/transactions/get` is first called, Plaid will wait for the data. For this reason, calling `/processor/investments/transactions/get` immediately after Link may take up to one to two minutes to return.\n\nData returned by the asynchronous investments extraction flow (when `async_update` is set to true) may not be immediately available to `/processor/investments/transactions/get`. To be alerted when the data is ready to be fetched, listen for the `HISTORICAL_UPDATE` webhook. If no investments history is ready when `/processor/investments/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.\n\nTo receive Investments Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.',
    }),
    validator('json', toStandardSchemaV1(ProcessorInvestmentsTransactionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get transaction data',
      externalDocs: { url: '/api/processor-partners/#processortransactionsget' },
      operationId: 'processorTransactionsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorTransactionsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                      apy: 0,
                      balances: {
                        available: 110.94,
                        current: 110.94,
                        iso_currency_code: 'USD',
                        limit: null,
                        unofficial_currency_code: null,
                      },
                      mask: '0000',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Standard 0% Interest Checking',
                      subtype: 'checking',
                      type: 'depository',
                    },
                    transactions: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        account_owner: null,
                        amount: 28.34,
                        iso_currency_code: 'USD',
                        unofficial_currency_code: null,
                        check_number: null,
                        counterparties: [
                          {
                            name: 'DoorDash',
                            type: 'marketplace',
                            logo_url: 'https://plaid-counterparty-logos.plaid.com/doordash_1.png',
                            website: 'doordash.com',
                            entity_id: 'YNRJg5o2djJLv52nBA1Yn1KpL858egYVo4dpm',
                            confidence_level: 'HIGH',
                          },
                          {
                            name: 'Burger King',
                            type: 'merchant',
                            logo_url: 'https://plaid-merchant-logos.plaid.com/burger_king_155.png',
                            website: 'burgerking.com',
                            entity_id: 'mVrw538wamwdm22mK8jqpp7qd5br0eeV9o4a1',
                            confidence_level: 'VERY_HIGH',
                          },
                        ],
                        date: '2023-09-28',
                        datetime: '2023-09-28T15:10:09Z',
                        authorized_date: '2023-09-27',
                        authorized_datetime: '2023-09-27T08:01:58Z',
                        location: {
                          address: null,
                          city: null,
                          region: null,
                          postal_code: null,
                          country: null,
                          lat: null,
                          lon: null,
                          store_number: null,
                        },
                        name: 'Dd Doordash Burgerkin',
                        merchant_name: 'Burger King',
                        merchant_entity_id: 'mVrw538wamwdm22mK8jqpp7qd5br0eeV9o4a1',
                        merchant_category_code: '5814',
                        logo_url: 'https://plaid-merchant-logos.plaid.com/burger_king_155.png',
                        website: 'burgerking.com',
                        payment_meta: {
                          by_order_of: null,
                          payee: null,
                          payer: null,
                          payment_method: null,
                          payment_processor: null,
                          ppd_id: null,
                          reason: null,
                          reference_number: null,
                        },
                        payment_channel: 'online',
                        pending: true,
                        pending_transaction_id: null,
                        personal_finance_category: {
                          primary: 'FOOD_AND_DRINK',
                          detailed: 'FOOD_AND_DRINK_FAST_FOOD',
                          confidence_level: 'VERY_HIGH',
                        },
                        personal_finance_category_icon_url:
                          'https://plaid-category-icons.plaid.com/PFC_FOOD_AND_DRINK.png',
                        transaction_id: 'yhnUVvtcGGcCKU0bcz8PDQr5ZUxUXebUvbKC0',
                        transaction_code: null,
                        transaction_type: 'digital',
                      },
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        account_owner: null,
                        amount: 72.1,
                        iso_currency_code: 'USD',
                        unofficial_currency_code: null,
                        check_number: null,
                        counterparties: [
                          {
                            name: 'Walmart',
                            type: 'merchant',
                            logo_url: 'https://plaid-merchant-logos.plaid.com/walmart_1100.png',
                            website: 'walmart.com',
                            entity_id: 'O5W5j4dN9OR3E6ypQmjdkWZZRoXEzVMz2ByWM',
                            confidence_level: 'VERY_HIGH',
                          },
                        ],
                        date: '2023-09-24',
                        datetime: '2023-09-24T11:01:01Z',
                        authorized_date: '2023-09-22',
                        authorized_datetime: '2023-09-22T10:34:50Z',
                        location: {
                          address: '13425 Community Rd',
                          city: 'Poway',
                          region: 'CA',
                          postal_code: '92064',
                          country: 'US',
                          lat: 32.959068,
                          lon: -117.037666,
                          store_number: '1700',
                        },
                        name: 'PURCHASE WM SUPERCENTER #1700',
                        merchant_name: 'Walmart',
                        merchant_entity_id: 'O5W5j4dN9OR3E6ypQmjdkWZZRoXEzVMz2ByWM',
                        merchant_category_code: '5411',
                        running_balance: 110.94,
                        logo_url: 'https://plaid-merchant-logos.plaid.com/walmart_1100.png',
                        website: 'walmart.com',
                        payment_meta: {
                          by_order_of: null,
                          payee: null,
                          payer: null,
                          payment_method: null,
                          payment_processor: null,
                          ppd_id: null,
                          reason: null,
                          reference_number: null,
                        },
                        payment_channel: 'in store',
                        pending: false,
                        pending_transaction_id: 'no86Eox18VHMvaOVL7gPUM9ap3aR1LsAVZ5nc',
                        personal_finance_category: {
                          primary: 'GENERAL_MERCHANDISE',
                          detailed: 'GENERAL_MERCHANDISE_SUPERSTORES',
                          confidence_level: 'VERY_HIGH',
                        },
                        personal_finance_category_icon_url:
                          'https://plaid-category-icons.plaid.com/PFC_GENERAL_MERCHANDISE.png',
                        transaction_id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNoSrzqDje',
                        transaction_code: null,
                        transaction_type: 'place',
                      },
                    ],
                    total_transactions: 2,
                    request_id: 'Wvhy9PZHQLV8njG',
                  },
                },
              },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        "The `/processor/transactions/get` endpoint allows developers to receive user-authorized transaction data for credit, depository, and loan-type accounts (coverage may be limited). Transaction data is standardized across financial institutions, and in many cases transactions are linked to a clean name, entity type, location, and category. Similarly, account data is standardized and returned with a clean name, number, balance, and other meta information where available.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.  Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/processor/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\n\nDue to the potentially large number of transactions associated with a processor token, results are paginated. Manipulate the `count` and `offset` parameters in conjunction with the `total_transactions` response body field to fetch all available transactions.\n\nData returned by `/processor/transactions/get` will be the data available for the processor token as of the most recent successful check for new transactions. Plaid typically checks for new data multiple times a day, but these checks may occur less frequently, such as once a day, depending on the institution. To force Plaid to check for new transactions, you can use the `/processor/transactions/refresh` endpoint.\n\nNote that data may not be immediately available to `/processor/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `transactions`, or upon the first call to `/processor/transactions/get`, if it wasn't. If no transaction history is ready when `/processor/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.\n\nTo receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.",
    }),
    validator('json', toStandardSchemaV1(ProcessorTransactionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/sync',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get incremental transaction updates on a processor token',
      externalDocs: { url: '/api/processor-partners/#processortransactionssync' },
      operationId: 'processorTransactionsSync',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorTransactionsSyncResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                      apy: 0,
                      balances: {
                        available: 110.94,
                        current: 110.94,
                        iso_currency_code: 'USD',
                        limit: null,
                        unofficial_currency_code: null,
                      },
                      mask: '0000',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Standard 0% Interest Checking',
                      subtype: 'checking',
                      type: 'depository',
                    },
                    added: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        account_owner: null,
                        amount: 72.1,
                        iso_currency_code: 'USD',
                        unofficial_currency_code: null,
                        check_number: null,
                        counterparties: [
                          {
                            name: 'Walmart',
                            type: 'merchant',
                            logo_url: 'https://plaid-merchant-logos.plaid.com/walmart_1100.png',
                            website: 'walmart.com',
                            entity_id: 'O5W5j4dN9OR3E6ypQmjdkWZZRoXEzVMz2ByWM',
                            confidence_level: 'VERY_HIGH',
                          },
                        ],
                        date: '2023-09-24',
                        datetime: '2023-09-24T11:01:01Z',
                        authorized_date: '2023-09-22',
                        authorized_datetime: '2023-09-22T10:34:50Z',
                        location: {
                          address: '13425 Community Rd',
                          city: 'Poway',
                          region: 'CA',
                          postal_code: '92064',
                          country: 'US',
                          lat: 32.959068,
                          lon: -117.037666,
                          store_number: '1700',
                        },
                        name: 'PURCHASE WM SUPERCENTER #1700',
                        merchant_name: 'Walmart',
                        merchant_entity_id: 'O5W5j4dN9OR3E6ypQmjdkWZZRoXEzVMz2ByWM',
                        merchant_category_code: '5411',
                        running_balance: 110.94,
                        logo_url: 'https://plaid-merchant-logos.plaid.com/walmart_1100.png',
                        website: 'walmart.com',
                        payment_meta: {
                          by_order_of: null,
                          payee: null,
                          payer: null,
                          payment_method: null,
                          payment_processor: null,
                          ppd_id: null,
                          reason: null,
                          reference_number: null,
                        },
                        payment_channel: 'in store',
                        pending: false,
                        pending_transaction_id: 'no86Eox18VHMvaOVL7gPUM9ap3aR1LsAVZ5nc',
                        personal_finance_category: {
                          primary: 'GENERAL_MERCHANDISE',
                          detailed: 'GENERAL_MERCHANDISE_SUPERSTORES',
                          confidence_level: 'VERY_HIGH',
                        },
                        personal_finance_category_icon_url:
                          'https://plaid-category-icons.plaid.com/PFC_GENERAL_MERCHANDISE.png',
                        transaction_id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNoSrzqDje',
                        transaction_code: null,
                        transaction_type: 'place',
                      },
                    ],
                    modified: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        account_owner: null,
                        amount: 28.34,
                        iso_currency_code: 'USD',
                        unofficial_currency_code: null,
                        check_number: null,
                        counterparties: [
                          {
                            name: 'DoorDash',
                            type: 'marketplace',
                            logo_url: 'https://plaid-counterparty-logos.plaid.com/doordash_1.png',
                            website: 'doordash.com',
                            entity_id: 'YNRJg5o2djJLv52nBA1Yn1KpL858egYVo4dpm',
                            confidence_level: 'HIGH',
                          },
                          {
                            name: 'Burger King',
                            type: 'merchant',
                            logo_url: 'https://plaid-merchant-logos.plaid.com/burger_king_155.png',
                            website: 'burgerking.com',
                            entity_id: 'mVrw538wamwdm22mK8jqpp7qd5br0eeV9o4a1',
                            confidence_level: 'VERY_HIGH',
                          },
                        ],
                        date: '2023-09-28',
                        datetime: '2023-09-28T15:10:09Z',
                        authorized_date: '2023-09-27',
                        authorized_datetime: '2023-09-27T08:01:58Z',
                        location: {
                          address: null,
                          city: null,
                          region: null,
                          postal_code: null,
                          country: null,
                          lat: null,
                          lon: null,
                          store_number: null,
                        },
                        name: 'Dd Doordash Burgerkin',
                        merchant_name: 'Burger King',
                        merchant_entity_id: 'mVrw538wamwdm22mK8jqpp7qd5br0eeV9o4a1',
                        merchant_category_code: '5814',
                        logo_url: 'https://plaid-merchant-logos.plaid.com/burger_king_155.png',
                        website: 'burgerking.com',
                        payment_meta: {
                          by_order_of: null,
                          payee: null,
                          payer: null,
                          payment_method: null,
                          payment_processor: null,
                          ppd_id: null,
                          reason: null,
                          reference_number: null,
                        },
                        payment_channel: 'online',
                        pending: true,
                        pending_transaction_id: null,
                        personal_finance_category: {
                          primary: 'FOOD_AND_DRINK',
                          detailed: 'FOOD_AND_DRINK_FAST_FOOD',
                          confidence_level: 'VERY_HIGH',
                        },
                        personal_finance_category_icon_url:
                          'https://plaid-category-icons.plaid.com/PFC_FOOD_AND_DRINK.png',
                        transaction_id: 'yhnUVvtcGGcCKU0bcz8PDQr5ZUxUXebUvbKC0',
                        transaction_code: null,
                        transaction_type: 'digital',
                      },
                    ],
                    removed: [
                      {
                        transaction_id: 'CmdQTNgems8BT1B7ibkoUXVPyAeehT3Tmzk0l',
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                      },
                    ],
                    next_cursor:
                      'tVUUL15lYQN5rBnfDIc1I8xudpGdIlw9nsgeXWvhOfkECvUeR663i3Dt1uf/94S8ASkitgLcIiOSqNwzzp+bh89kirazha5vuZHBb2ZA5NtCDkkV',
                    has_more: false,
                    request_id: '45QSn',
                    transactions_update_status: 'HISTORICAL_UPDATE_COMPLETE',
                  },
                },
              },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        '\nThe `/processor/transactions/sync` endpoint retrieves transactions associated with an Item and can fetch updates using a cursor to track which updates have already been seen.\n\nFor important instructions on integrating with `/processor/transactions/sync`, see the [Transactions integration overview](https://plaid.com/docs/transactions/#integration-overview). If you are migrating from an existing integration using `/processor/transactions/get`, see the [Transactions Sync migration guide](https://plaid.com/docs/transactions/sync-migration/).\n\nThis endpoint supports `credit`, `depository`, and `loan`-type accounts. For `investments` accounts, use `/processor/investments/transactions/get` instead.\n\nWhen retrieving paginated updates, track both the `next_cursor` from the latest response and the original cursor from the first call in which `has_more` was `true`; if a call to `/processor/transactions/sync` fails when retrieving a paginated update (e.g. due to the [`TRANSACTIONS_SYNC_MUTATION_DURING_PAGINATION`](https://plaid.com/docs/errors/transactions/#transactions_sync_mutation_during_pagination) error), the entire pagination request loop must be restarted beginning with the cursor for the first page of the update, rather than retrying only the single request that failed.\n\nIf transactions data is not yet available for the Item, which can happen if the Item was not initialized with transactions during the `/link/token/create` call or if `/processor/transactions/sync` was called within a few seconds of Item creation, `/processor/transactions/sync` will return empty transactions arrays.\n\nPlaid typically checks for new transactions data between one and four times per day, depending on the institution. To find out when transactions were last updated for an Item, use the [Item Debugger](https://plaid.com/docs/account/activity/#troubleshooting-with-item-debugger) or call `/item/get`; the `item.status.transactions.last_successful_update` field will show the timestamp of the most recent successful update. To force Plaid to check for new transactions, use the `/processor/transactions/refresh` endpoint.\n\nTo be alerted when new transactions are available, listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) webhook.\n\nTo receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.',
    }),
    validator('json', toStandardSchemaV1(ProcessorTransactionsSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/refresh',
    describeRoute({
      tags: ['plaid'],
      summary: 'Refresh transaction data',
      externalDocs: { url: '/api/processor-partners/#processortransactionsrefresh' },
      operationId: 'processorTransactionsRefresh',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorTransactionsRefreshResponseSchema)),
              examples: { 'example-1': { value: { request_id: '1vwmF5TBQwiqfwP' } } },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        '`/processor/transactions/refresh` is an optional endpoint for users of the Transactions product. It initiates an on-demand extraction to fetch the newest transactions for a processor token. This on-demand extraction takes place in addition to the periodic extractions that automatically occur one or more times per day for any Transactions-enabled processor token. If changes to transactions are discovered after calling `/processor/transactions/refresh`, Plaid will fire a webhook: for `/processor/transactions/sync` users, [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) will be fired if there are any transactions updated, added, or removed. For users of both `/processor/transactions/sync` and `/processor/transactions/get`, [`TRANSACTIONS_REMOVED`](https://plaid.com/docs/api/products/transactions/#transactions_removed) will be fired if any removed transactions are detected, and [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/transactions/#default_update) will be fired if any new transactions are detected. New transactions can be fetched by calling `/processor/transactions/get` or `/processor/transactions/sync`. Note that the `/processor/transactions/refresh` endpoint is not supported for Capital One (`ins_128026`) non-depository accounts and will result in a `PRODUCTS_NOT_SUPPORTED` error if called on an Item that contains only non-depository accounts from that institution.\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\n`/processor/transactions/refresh` is offered as an add-on to Transactions and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.',
    }),
    validator('json', toStandardSchemaV1(ProcessorTransactionsRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/transactions/recurring/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Fetch recurring transaction streams',
      externalDocs: { url: '/api/processor-partners/#processortransactionsrecurringget' },
      operationId: 'processorTransactionsRecurringGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorTransactionsRecurringGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    updated_datetime: '2022-05-01T00:00:00Z',
                    inflow_streams: [
                      {
                        account_id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNoSrzqDje',
                        stream_id: 'no86Eox18VHMvaOVL7gPUM9ap3aR1LsAVZ5nc',
                        category: null,
                        category_id: null,
                        description: 'Platypus Payroll',
                        merchant_name: null,
                        personal_finance_category: {
                          primary: 'INCOME',
                          detailed: 'INCOME_WAGES',
                          confidence_level: 'UNKNOWN',
                        },
                        first_date: '2022-02-28',
                        last_date: '2022-04-30',
                        predicted_next_date: '2022-05-15',
                        frequency: 'SEMI_MONTHLY',
                        transaction_ids: [
                          'nkeaNrDGrhdo6c4qZWDA8ekuIPuJ4Avg5nKfw',
                          'EfC5ekksdy30KuNzad2tQupW8WIPwvjXGbGHL',
                          'ozfvj3FFgp6frbXKJGitsDzck5eWQH7zOJBYd',
                          'QvdDE8AqVWo3bkBZ7WvCd7LskxVix8Q74iMoK',
                          'uQozFPfMzibBouS9h9tz4CsyvFll17jKLdPAF',
                        ],
                        average_amount: {
                          amount: -800,
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                        last_amount: {
                          amount: -1000,
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                        is_active: true,
                        status: 'MATURE',
                        is_user_modified: false,
                      },
                    ],
                    outflow_streams: [
                      {
                        account_id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNoSrzqDff',
                        stream_id: 'no86Eox18VHMvaOVL7gPUM9ap3aR1LsAVZ5nd',
                        category: null,
                        category_id: null,
                        description: 'ConEd Bill Payment',
                        merchant_name: 'ConEd',
                        personal_finance_category: {
                          primary: 'RENT_AND_UTILITIES',
                          detailed: 'RENT_AND_UTILITIES_GAS_AND_ELECTRICITY',
                          confidence_level: 'UNKNOWN',
                        },
                        first_date: '2022-02-04',
                        last_date: '2022-05-02',
                        predicted_next_date: '2022-06-02',
                        frequency: 'MONTHLY',
                        transaction_ids: [
                          'yhnUVvtcGGcCKU0bcz8PDQr5ZUxUXebUvbKC0',
                          'HPDnUVgI5Pa0YQSl0rxwYRwVXeLyJXTWDAvpR',
                          'jEPoSfF8xzMClE9Ohj1he91QnvYoSdwg7IT8L',
                          'CmdQTNgems8BT1B7ibkoUXVPyAeehT3Tmzk0l',
                        ],
                        average_amount: {
                          amount: 85,
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                        last_amount: {
                          amount: 100,
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                        is_active: true,
                        status: 'MATURE',
                        is_user_modified: false,
                      },
                      {
                        account_id: 'lPNjeW1nR6CDn5okmGQ6hEpMo4lLNoSrzqDff',
                        stream_id: 'SrBNJZDuUMweodmPmSOeOImwsWt53ZXfJQAfC',
                        category: null,
                        category_id: null,
                        description: 'Costco Annual Membership',
                        merchant_name: 'Costco',
                        personal_finance_category: {
                          primary: 'GENERAL_MERCHANDISE',
                          detailed: 'GENERAL_MERCHANDISE_SUPERSTORES',
                          confidence_level: 'UNKNOWN',
                        },
                        first_date: '2022-01-23',
                        last_date: '2023-01-22',
                        predicted_next_date: '2024-01-22',
                        frequency: 'ANNUALLY',
                        transaction_ids: [
                          'yqEBJ72cS4jFwcpxJcDuQr94oAQ1R1lMC33D4',
                          'Kz5Hm3cZCgpn4tMEKUGAGD6kAcxMBsEZDSwJJ',
                        ],
                        average_amount: {
                          amount: 120,
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                        last_amount: {
                          amount: 120,
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                        },
                        is_active: true,
                        status: 'MATURE',
                        is_user_modified: false,
                      },
                    ],
                    request_id: 'tbFyCEqkU775ZGG',
                  },
                },
              },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      description:
        "The `/processor/transactions/recurring/get` endpoint allows developers to receive a summary of the recurring outflow and inflow streams (expenses and deposits) from a user's checking, savings or credit card accounts. Additionally, Plaid provides key insights about each recurring stream including the category, merchant, last amount, and more. Developers can use these insights to build tools and experiences that help their users better manage cash flow, monitor subscriptions, reduce spend, and stay on track with bill payments.\n\nThis endpoint is offered as an add-on to Transactions. To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.\n\nThis endpoint can only be called on a processor token that has already been initialized with Transactions (either during Link, by specifying it in `/link/token/create`; or after Link, by calling `/processor/transactions/get` or `/processor/transactions/sync`). Once all historical transactions have been fetched, call `/processor/transactions/recurring/get` to receive the Recurring Transactions streams and subscribe to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook. To know when historical transactions have been fetched, if you are using `/processor/transactions/sync` listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#SyncUpdatesAvailableWebhook-historical-update-complete) webhook and check that the `historical_update_complete` field in the payload is `true`. If using `/processor/transactions/get`, listen for the [`HISTORICAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#historical_update) webhook.\n\nAfter the initial call, you can call the `/processor/transactions/recurring/get` endpoint at any point in the future to retrieve the latest summary of recurring streams. Listen to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook to be notified when new updates are available.\n\nTo receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.",
    }),
    validator('json', toStandardSchemaV1(ProcessorTransactionsRecurringGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/evaluate',
    describeRoute({
      tags: ['plaid'],
      summary: 'Evaluate a planned ACH transaction',
      externalDocs: { url: '/api/processor-partners/#processorsignalevaluate' },
      operationId: 'processorSignalEvaluate',
      description:
        "Use `/processor/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment and additional risk signals.\n\n`/processor/signal/evaluate` uses Rulesets that are configured on the end customer's Dashboard and can be used with either the Signal Transaction Scores product or the Balance product. Which product is used will be determined by the `ruleset_key` that you provide. Note that only customer-configured rulesets work with this endpoint; as a processor partner, you cannot create or configure your own rulesets. For more details, see [Signal Rules](https://plaid.com/docs/signal/signal-rules/).\n\nNote: This request may have higher latency if Signal Transaction Scores is being added to an existing Item for the first time, or when using a Balance-only ruleset. This is because Plaid must communicate directly with the institution to request data.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorSignalEvaluateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    ruleset: {
                      result: 'ACCEPT',
                      ruleset_key: 'primary-ruleset',
                      triggered_rule_details: {},
                    },
                    scores: {
                      customer_initiated_return_risk: { score: 9 },
                      bank_initiated_return_risk: { score: 72 },
                    },
                    core_attributes: { available_balance: 2000, current_balance: 2200 },
                    warnings: [],
                    request_id: 'mdqfuVxeoza6mhu',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ProcessorSignalEvaluateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/decision/report',
    describeRoute({
      tags: ['plaid'],
      summary: 'Report whether you initiated an ACH transaction',
      externalDocs: { url: '/api/processor-partners/#processorsignaldecisionreport' },
      operationId: 'processorSignalDecisionReport',
      description:
        "After you call `/processor/signal/evaluate`, Plaid will normally infer the outcome from your Signal Rules. However, if you are not using Signal Rules, if the Signal Rules outcome was `REVIEW`, or if you take a different action than the one determined by the Signal Rules, you will need to call `/processor/signal/decision/report`. This helps improve Signal Transaction Score accuracy for your account and is necessary for proper functioning of the rule performance and rule tuning capabilities in the Dashboard. If your effective decision changes after calling `/processor/signal/decision/report` (for example, you indicated that you accepted a transaction, but later on, your payment processor rejected it, so it was never initiated), call `/processor/signal/decision/report` again for the transaction to correct Plaid's records.\n\nIf you are using Plaid Transfer as your payment processor, you also do not need to call `/processor/signal/decision/report`, as Plaid can infer outcomes from your Transfer activity.\n\nIf using a Balance-only ruleset, this endpoint will not impact scores (Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorSignalDecisionReportResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ProcessorSignalDecisionReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/return/report',
    describeRoute({
      tags: ['plaid'],
      summary: 'Report a return for an ACH transaction',
      externalDocs: { url: '/api/processor-partners/#processorsignalreturnreport' },
      operationId: 'processorSignalReturnReport',
      description:
        'Call the `/processor/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/processor/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trend in your portfolio.\n\nIf you are using the [Plaid Transfer product](https://plaid.com/docs/transfer) to create transfers, it is not necessary to use this endpoint, as Plaid already knows whether the transfer was returned.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorSignalReturnReportResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ProcessorSignalReturnReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/prepare',
    describeRoute({
      tags: ['plaid'],
      summary: 'Opt-in a processor token to Signal',
      externalDocs: { url: '/api/processor-partners/#processorsignalprepare' },
      operationId: 'processorSignalPrepare',
      description:
        'When a processor token is not initialized with `signal`, call `/processor/signal/prepare` to opt-in that processor token to the data collection process, which will improve the accuracy of the Signal Transaction Score.\n\nIf this endpoint is called with a processor token that is already initialized with `signal`, it will return a 200 response and will not modify the processor token.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorSignalPrepareResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ProcessorSignalPrepareRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/bank_transfer/create',
    describeRoute({
      tags: ['plaid'],
      summary: '(Deprecated) Create a bank transfer as a processor',
      deprecated: true,
      externalDocs: { url: '/api/processor-partners/#bank_transfercreate' },
      operationId: 'processorBankTransferCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorBankTransferCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    bank_transfer: {
                      account_id: '6qL6lWoQkAfNE3mB8Kk5tAnvpX81qefrvvl7B',
                      ach_class: 'ppd',
                      amount: '12.34',
                      cancellable: true,
                      created: '2020-08-06T17:27:15Z',
                      custom_tag: 'my tag',
                      description: 'Testing2',
                      direction: 'outbound',
                      failure_reason: null,
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      iso_currency_code: 'USD',
                      metadata: { key1: 'value1', key2: 'value2' },
                      network: 'ach',
                      origination_account_id: '11111111-1111-1111-1111-111111111111',
                      status: 'pending',
                      type: 'credit',
                      user: {
                        email_address: 'plaid@plaid.com',
                        legal_name: 'John Smith',
                        routing_number: '111111111',
                      },
                    },
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'Use the `/processor/bank_transfer/create` endpoint to initiate a new bank transfer as a processor',
    }),
    validator('json', toStandardSchemaV1(ProcessorBankTransferCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/liabilities/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve Liabilities data',
      externalDocs: { url: '/api/processor-partners/#processorliabilitiesget' },
      operationId: 'processorLiabilitiesGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorLiabilitiesGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'dVzbVMLjrxTnLjX4G66XUp5GLklm4oiZy88yK',
                      apy: null,
                      balances: {
                        available: null,
                        current: 410,
                        iso_currency_code: 'USD',
                        limit: 2000,
                        unofficial_currency_code: null,
                      },
                      mask: '3333',
                      name: 'Plaid Credit Card',
                      official_name: 'Plaid Diamond 12.5% APR Interest Credit Card',
                      subtype: 'credit card',
                      type: 'credit',
                    },
                    liabilities: {
                      credit: [
                        {
                          account_id: 'dVzbVMLjrxTnLjX4G66XUp5GLklm4oiZy88yK',
                          aprs: [
                            {
                              apr_percentage: 15.24,
                              apr_type: 'balance_transfer_apr',
                              balance_subject_to_apr: 1562.32,
                              interest_charge_amount: 130.22,
                            },
                            {
                              apr_percentage: 27.95,
                              apr_type: 'cash_apr',
                              balance_subject_to_apr: 56.22,
                              interest_charge_amount: 14.81,
                            },
                            {
                              apr_percentage: 12.5,
                              apr_type: 'purchase_apr',
                              balance_subject_to_apr: 157.01,
                              interest_charge_amount: 25.66,
                            },
                            {
                              apr_percentage: 0,
                              apr_type: 'special',
                              balance_subject_to_apr: 1000,
                              interest_charge_amount: 0,
                            },
                          ],
                          is_overdue: false,
                          last_payment_amount: 168.25,
                          last_payment_date: '2019-05-22',
                          last_statement_issue_date: '2019-05-28',
                          last_statement_balance: 1708.77,
                          minimum_payment_amount: 20,
                          next_payment_due_date: '2020-05-28',
                          cash_advance_limit: 500,
                        },
                      ],
                      mortgage: [],
                      student: [],
                    },
                    request_id: 'dTnnm60WgKGLnKL',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/processor/liabilities/get` endpoint returns various details about a loan or credit account. Liabilities data is available primarily for US financial institutions, with some limited coverage of Canadian institutions. Currently supported account types are account type `credit` with account subtype `credit card` or `paypal`, and account type `loan` with account subtype `student` or `mortgage`.\n\nThe types of information returned by Liabilities can include balances and due dates, loan terms, and account details such as original loan amount and guarantor. Data is refreshed approximately once per day; the latest data can be retrieved by calling `/processor/liabilities/get`.\n\nNote: This request may take some time to complete if `liabilities` was not specified as an initial product when creating the processor token. This is because Plaid must communicate directly with the institution to retrieve the additional data.',
    }),
    validator('json', toStandardSchemaV1(ProcessorLiabilitiesGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/identity/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve Identity data',
      externalDocs: { url: '/api/processor-partners/#processoridentityget' },
      operationId: 'processorIdentityGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorIdentityGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'XMGPJy4q1gsQoKd5z9R3tK8kJ9EWL8SdkgKMq',
                      apy: 0,
                      balances: {
                        available: 100,
                        current: 110,
                        iso_currency_code: 'USD',
                        limit: null,
                        unofficial_currency_code: null,
                      },
                      mask: '0000',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Standard 0% Interest Checking',
                      owners: [
                        {
                          addresses: [
                            {
                              data: {
                                city: 'Malakoff',
                                country: 'US',
                                postal_code: '14236',
                                region: 'NY',
                                street: '2992 Cameron Road',
                              },
                              primary: true,
                            },
                            {
                              data: {
                                city: 'San Matias',
                                country: 'US',
                                postal_code: '93405-2255',
                                region: 'CA',
                                street: '2493 Leisure Lane',
                              },
                              primary: false,
                            },
                          ],
                          emails: [
                            { data: 'accountholder0@example.com', primary: true, type: 'primary' },
                            {
                              data: 'accountholder1@example.com',
                              primary: false,
                              type: 'secondary',
                            },
                            {
                              data: 'extraordinarily.long.email.username.123456@reallylonghostname.com',
                              primary: false,
                              type: 'other',
                            },
                          ],
                          names: ['Alberta Bobbeth Charleson'],
                          phone_numbers: [
                            { data: '2025550123', primary: false, type: 'home' },
                            { data: '1112224444', primary: false, type: 'work' },
                            { data: '1112225555', primary: false, type: 'mobile1' },
                          ],
                        },
                      ],
                      subtype: 'checking',
                      type: 'depository',
                    },
                    request_id: 'eOPkBl6t33veI2J',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/processor/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses.',
    }),
    validator('json', toStandardSchemaV1(ProcessorIdentityGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/identity/match',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve identity match score',
      externalDocs: { url: '/api/processor-partners/#processoridentitymatch' },
      operationId: 'processorIdentityMatch',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorIdentityMatchResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                      apy: 0,
                      balances: {
                        available: null,
                        current: null,
                        iso_currency_code: null,
                        limit: null,
                        unofficial_currency_code: null,
                      },
                      mask: '0000',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Standard 0% Interest Checking',
                      legal_name: {
                        score: 90,
                        is_nickname_match: true,
                        is_first_name_or_last_name_match: true,
                        is_business_name_detected: false,
                      },
                      phone_number: { score: 100 },
                      email_address: { score: 100 },
                      address: { score: 100, is_postal_code_match: true },
                      subtype: 'checking',
                      type: 'depository',
                    },
                    request_id: '3nARps6TOYtbACO',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "The `/processor/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.\n\nFields within the `balances` object will always be null when retrieved by `/processor/identity/match`. Instead, use the `/processor/balance/get` endpoint to retrieve balance data.",
    }),
    validator('json', toStandardSchemaV1(ProcessorIdentityMatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/balance/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Retrieve Balance data',
      externalDocs: { url: '/api/processor-partners/#processorbalanceget' },
      operationId: 'processorBalanceGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorBalanceGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'QKKzevvp33HxPWpoqn6rI13BxW4awNSjnw4xv',
                      apy: 0,
                      balances: {
                        available: 100,
                        current: 110,
                        limit: null,
                        iso_currency_code: 'USD',
                        unofficial_currency_code: null,
                      },
                      mask: '0000',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Checking',
                      subtype: 'checking',
                      type: 'depository',
                    },
                    request_id: '1zlMf',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'The `/processor/balance/get` endpoint returns the real-time balance for the account associated with the processor token. While other endpoints may return a balance object, only `/processor/balance/get` forces the available and current balance fields to be refreshed rather than cached. ',
    }),
    validator('json', toStandardSchemaV1(ProcessorBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create processor token',
      externalDocs: { url: '/api/processors/#processortokencreate' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorTokenCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    processor_token: 'processor-sandbox-0a1b2c3d-4e5f-6a7b-8c9d-0e1f2a3b4c5d',
                    request_id: 'xrQNYZ7Zoh6R7gV',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'processorTokenCreate',
      description:
        "Used to create a token suitable for sending to one of Plaid's partners to enable integrations. To create a Stripe bank account token (`btok_...`), use `/processor/stripe/bank_account_token/create`. If using multiple processors, multiple different processor tokens can be created for a single access token. Once created, a processor token for a given Item can be modified by calling `/processor/token/permissions/set`. To revoke the processor's access, the entire Item must be deleted by calling `/item/remove`.",
    }),
    validator('json', toStandardSchemaV1(ProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/permissions/set',
    describeRoute({
      tags: ['plaid'],
      summary: "Control a processor's access to products",
      externalDocs: { url: '/api/processors/#processortokenpermissionsset' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorTokenPermissionsSetResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'xrQNYZ7Zoh6R7gV' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'processorTokenPermissionsSet',
      description:
        "Used to control a processor's access to products on the given processor token. By default, a processor will have access to all available products on the corresponding item. To restrict access to a particular set of products, call this endpoint with the desired products. To restore access to all available products, call this endpoint with an empty list. This endpoint can be called multiple times as your needs and your processor's needs change.",
    }),
    validator('json', toStandardSchemaV1(ProcessorTokenPermissionsSetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/permissions/get',
    describeRoute({
      tags: ['plaid'],
      summary: "Get a processor token's product permissions",
      externalDocs: { url: '/api/processors/#processortokenpermissionsget' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorTokenPermissionsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: 'xrQNYZ7Zoh6R7gV',
                    products: ['auth', 'balance', 'identity'],
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'processorTokenPermissionsGet',
      description:
        "Used to get a processor token's product permissions. The `products` field will be an empty list if the processor can access all available products.",
    }),
    validator('json', toStandardSchemaV1(ProcessorTokenPermissionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/webhook/update',
    describeRoute({
      tags: ['plaid'],
      summary: "Update a processor token's webhook URL",
      externalDocs: { url: '/api/processor-partners/#processortokenwebhookupdate' },
      operationId: 'processorTokenWebhookUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorTokenWebhookUpdateResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'vYK11LNTfRoAMbj' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        'This endpoint allows you, the processor, to update the webhook URL associated with a processor token. This request triggers a `WEBHOOK_UPDATE_ACKNOWLEDGED` webhook to the newly specified webhook URL.',
    }),
    validator('json', toStandardSchemaV1(ProcessorTokenWebhookUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/stripe/bank_account_token/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create Stripe bank account token',
      externalDocs: { url: '/api/processors/#processorstripebank_account_tokencreate' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ProcessorStripeBankAccountTokenCreateResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    stripe_bank_account_token: 'btok_5oEetfLzPklE1fwJZ7SG',
                    request_id: 'xrQNYZ7Zoh6R7gV',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'processorStripeBankAccountTokenCreate',
      description:
        "\nUsed to create a token suitable for sending to Stripe to enable Plaid-Stripe integrations. For a detailed guide on integrating Stripe, see [Add Stripe to your app](https://plaid.com/docs/auth/partnerships/stripe/).\n\nNote that the Stripe bank account token is a one-time use token. To store bank account information for later use, you can use a Stripe customer object and create an associated bank account from the token, or you can use a Stripe Custom account and create an associated external bank account from the token. This bank account information should work indefinitely, unless the user's bank account information changes or they revoke Plaid's permissions to access their account. Stripe bank account information cannot be modified once the bank account token has been created. If you ever need to change the bank account details used by Stripe for a specific customer, have the user go through Link again and create a new bank account token from the new `access_token`.\n\nTo revoke a bank account token, the entire underlying access token must be revoked using `/item/remove`.",
    }),
    validator('json', toStandardSchemaV1(ProcessorStripeBankAccountTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/apex/processor_token/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create Apex processor token',
      externalDocs: { url: '/none/' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorTokenCreateResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      operationId: 'processorApexProcessorTokenCreate',
      description:
        'Used to create a token suitable for sending to Apex to enable Plaid-Apex integrations.',
    }),
    validator('json', toStandardSchemaV1(ProcessorApexProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
