import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  _200AccountsAccountIdBalancesReadResponse,
  _200AccountsAccountIdBeneficiariesReadResponse,
  _200AccountsAccountIdDirectDebitsReadResponse,
  _200AccountsAccountIdOffersReadResponse,
  _200AccountsAccountIdPartiesReadResponse,
  _200AccountsAccountIdPartyReadResponse,
  _200AccountsAccountIdProductReadResponse,
  _200AccountsAccountIdReadResponse,
  _200AccountsAccountIdScheduledPaymentsReadResponse,
  _200AccountsAccountIdStandingOrdersReadResponse,
  _200AccountsAccountIdStatementsReadResponse,
  _200AccountsAccountIdStatementsStatementIdFileReadResponse,
  _200AccountsAccountIdStatementsStatementIdReadResponse,
  _200AccountsAccountIdStatementsStatementIdTransactionsReadResponse,
  _200AccountsAccountIdTransactionsReadResponse,
  _200AccountsReadResponse,
  _400ErrorResponse,
  _401ErrorResponse,
  _403ErrorResponse,
  _404ErrorResponse,
  _405ErrorResponse,
  _406ErrorResponse,
  _429ErrorResponse,
  _500ErrorResponse,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      operationId: 'GetAccounts',
      responses: {
        '200': _200AccountsReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Accounts',
      tags: ['Accounts'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId',
    describeRoute({
      operationId: 'GetAccountsAccountId',
      responses: {
        '200': _200AccountsAccountIdReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Accounts',
      tags: ['Accounts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/balances',
    describeRoute({
      operationId: 'GetAccountsAccountIdBalances',
      responses: {
        '200': _200AccountsAccountIdBalancesReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Balances',
      tags: ['Balances'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/beneficiaries',
    describeRoute({
      operationId: 'GetAccountsAccountIdBeneficiaries',
      responses: {
        '200': _200AccountsAccountIdBeneficiariesReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Beneficiaries',
      tags: ['Beneficiaries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/direct-debits',
    describeRoute({
      operationId: 'GetAccountsAccountIdDirectDebits',
      responses: {
        '200': _200AccountsAccountIdDirectDebitsReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Direct Debits',
      tags: ['Direct Debits'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/offers',
    describeRoute({
      operationId: 'GetAccountsAccountIdOffers',
      responses: {
        '200': _200AccountsAccountIdOffersReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Offers',
      tags: ['Offers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/parties',
    describeRoute({
      operationId: 'GetAccountsAccountIdParties',
      responses: {
        '200': _200AccountsAccountIdPartiesReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Parties',
      tags: ['Parties'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/party',
    describeRoute({
      operationId: 'GetAccountsAccountIdParty',
      responses: {
        '200': _200AccountsAccountIdPartyReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Parties',
      tags: ['Parties'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/product',
    describeRoute({
      operationId: 'GetAccountsAccountIdProduct',
      responses: {
        '200': _200AccountsAccountIdProductReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Products',
      tags: ['Products'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/scheduled-payments',
    describeRoute({
      operationId: 'GetAccountsAccountIdScheduledPayments',
      responses: {
        '200': _200AccountsAccountIdScheduledPaymentsReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Scheduled Payments',
      tags: ['Scheduled Payments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/standing-orders',
    describeRoute({
      operationId: 'GetAccountsAccountIdStandingOrders',
      responses: {
        '200': _200AccountsAccountIdStandingOrdersReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Standing Orders',
      tags: ['Standing Orders'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/statements',
    describeRoute({
      operationId: 'GetAccountsAccountIdStatements',
      responses: {
        '200': _200AccountsAccountIdStatementsReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Statements',
      tags: ['Statements'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromStatementDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toStatementDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/statements/:StatementId',
    describeRoute({
      operationId: 'GetAccountsAccountIdStatementsStatementId',
      responses: {
        '200': _200AccountsAccountIdStatementsStatementIdReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Statements',
      tags: ['Statements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ StatementId: Schema.String, AccountId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/statements/:StatementId/file',
    describeRoute({
      operationId: 'GetAccountsAccountIdStatementsStatementIdFile',
      responses: {
        '200': _200AccountsAccountIdStatementsStatementIdFileReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Statements',
      tags: ['Statements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ StatementId: Schema.String, AccountId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/statements/:StatementId/transactions',
    describeRoute({
      operationId: 'GetAccountsAccountIdStatementsStatementIdTransactions',
      responses: {
        '200': _200AccountsAccountIdStatementsStatementIdTransactionsReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '404': _404ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Transactions',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ StatementId: Schema.String, AccountId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:AccountId/transactions',
    describeRoute({
      operationId: 'GetAccountsAccountIdTransactions',
      responses: {
        '200': _200AccountsAccountIdTransactionsReadResponse,
        '400': _400ErrorResponse,
        '401': _401ErrorResponse,
        '403': _403ErrorResponse,
        '405': _405ErrorResponse,
        '406': _406ErrorResponse,
        '429': _429ErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ PSUOAuth2Security: ['accounts'] }],
      summary: 'Get Transactions',
      tags: ['Transactions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromBookingDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toBookingDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
              ),
            ),
          ),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          authorization: Schema.String,
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
