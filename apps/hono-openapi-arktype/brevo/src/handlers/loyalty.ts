import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorModelSchema,
  BalanceDefinitionSchema,
  BalanceLimitSchema,
  TransactionSchema,
  LoyaltyProgramSchema,
  RedeemSchema,
  RuleConditionResponseSchema,
  ValueResponseSchema,
  TierGroupSchema,
  TierSchema,
} from '../components'

export const loyaltyHandler = new Hono()
  .get(
    '/loyalty/balance/programs/:pid/active-balance',
    describeRoute({
      description: 'Returns Active Balances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'count?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Total number of active balances.'),
                  'loyaltyProgramId?': type('string.uuid').describe(
                    'Unique identifier of the loyalty program.',
                  ),
                  'contactId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Unique identifier of the contact.'),
                  'balanceDefinitionId?': type('string.uuid').describe(
                    'Unique identifier of the balance definition.',
                  ),
                  'activeBalances?': type(
                    type({
                      'id?': type('string.uuid').describe(
                        'Unique identifier of the balance entry.',
                      ),
                      'amount?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('Current balance amount.'),
                      'createdAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp when the balance was created.'),
                      'expiresAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp when the balance expires (if applicable).'),
                    }),
                  )
                    .array()
                    .describe('List of active balances.'),
                }).describe(
                  'Active balance response for a specific contact and balance definition.',
                ),
              ),
            },
          },
          description: 'Successful retrieval of active balances',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'subscription not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get Active Balances API',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sortField?': "'createdAt'",
        'sort?': "'asc' | 'desc'",
        contactId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        balanceDefinitionId: 'string.uuid',
        'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions',
    describeRoute({
      description: 'Returns balance definition page',
      operationId: 'getBalanceDefinitionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'items?': type(BalanceDefinitionSchema)
                    .array()
                    .describe('list of balance definitions'),
                }),
              ),
            },
          },
          description: 'Successful retrieval of balance definition page',
        },
        '204': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'No content',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance definition list',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sortField?': "'name' | 'created_at' | 'updated_at'",
        'sort?': "'asc' | 'desc'",
        'version?': "'active' | 'draft'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions',
    describeRoute({
      description: 'Creates balance definition and returns information',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BalanceDefinitionSchema) } },
          description: 'Successful creation of balance definition',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'No content',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create balance definition',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        'balanceAvailabilityDurationModifier?': type(
          "'noModification' | 'startOfPeriod' | 'endOfPeriod'",
        ).describe('Defines when the balance expires within the selected duration.'),
        'balanceAvailabilityDurationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Unit of time for balance validity.',
        ),
        'balanceAvailabilityDurationValue?': type('number.integer').describe(
          'Number of time units before the balance expires.',
        ),
        'balanceExpirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
        ),
        'balanceOptionAmountOvertakingStrategy?': type("'strict' | 'partial'").describe(
          'Defines whether partial credit is allowed when reaching max balance.',
        ),
        'balanceOptionCreditRounding?': type("'lower' | 'upper' | 'natural'").describe(
          'Defines rounding strategy for credit transactions.',
        ),
        'balanceOptionDebitRounding?': type("'lower' | 'upper' | 'natural'").describe(
          'Defines rounding strategy for debit transactions.',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Short description of the balance definition.'),
        'imageRef?': type('string').describe('URL of an optional image reference.'),
        'maxAmount?': type('number').describe('Maximum allowable balance amount.'),
        'maxCreditAmountLimit?': type('number').describe('Maximum credit allowed per operation.'),
        'maxDebitAmountLimit?': type('number').describe('Maximum debit allowed per operation.'),
        'meta?': type({
          'isInternal?': type('boolean').describe(
            'Indicates whether the balance definition is internal.',
          ),
          '+': 'delete',
        }).describe('Additional metadata for the balance definition.'),
        'minAmount?': type('number').describe('Minimum allowable balance amount.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Name of the balance definition.'),
        unit: type
          .enumerated(
            'POINTS',
            'EUR',
            'USD',
            'MXN',
            'GBP',
            'INR',
            'CAD',
            'SGD',
            'RON',
            'JPY',
            'MYR',
            'CLP',
            'PEN',
            'MAD',
            'AUD',
            'CHF',
            'BRL',
          )
          .describe('Unit of balance measurement.'),
      }).describe(
        'Payload for creating a new balance definition, specifying expiration rules, rounding strategies, and constraints.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    describeRoute({
      description: 'Returns balance definition',
      operationId: 'getBalanceDefinition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BalanceDefinitionSchema) } },
          description: 'Successful retrieval of balance definition',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance definition',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid', bdid: 'string.uuid' })),
    validator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    describeRoute({
      description: 'Updates Balance definition',
      operationId: 'updateBalanceDefinition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BalanceDefinitionSchema) } },
          description: 'Successful update of balance definition',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: "balance definition doesn't exist",
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '424': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Failed Dependency Error',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Update balance definition',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid', bdid: 'string.uuid' })),
    validator(
      'json',
      type({
        'balanceAvailabilityDurationModifier?': type(
          "'noModification' | 'startOfPeriod' | 'endOfPeriod'",
        ).describe('Defines when the balance expires within the selected duration.'),
        'balanceAvailabilityDurationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Unit of time for balance validity.',
        ),
        'balanceAvailabilityDurationValue?': type('number.integer').describe(
          'Number of time units before the balance expires.',
        ),
        'balanceExpirationDate?': type('string').describe(
          'Expiration date (`dd/mm` format) or empty if not applicable.',
        ),
        'balanceOptionAmountOvertakingStrategy?': type("'strict' | 'partial'").describe(
          'Defines whether partial credit is allowed when reaching max balance.',
        ),
        'balanceOptionCreditRounding?': type("'lower' | 'upper' | 'natural'").describe(
          'Rounding strategy for credit transactions.',
        ),
        'balanceOptionDebitRounding?': type("'lower' | 'upper' | 'natural'").describe(
          'Rounding strategy for debit transactions.',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Short description of the balance definition.'),
        'imageRef?': type('string').describe('URL of an optional image reference.'),
        'maxAmount?': type('number').describe('Maximum allowable balance amount.'),
        'maxCreditAmountLimit?': type('number').describe('Maximum credit allowed per operation.'),
        'maxDebitAmountLimit?': type('number').describe('Maximum debit allowed per operation.'),
        'meta?': type({
          'isInternal?': type('boolean').describe(
            'Indicates whether the balance definition is internal.',
          ),
          '+': 'delete',
        }).describe('Optional metadata for the balance definition.'),
        'minAmount?': type('number').describe('Minimum allowable balance amount.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Name of the balance definition.'),
        unit: type
          .enumerated(
            'POINTS',
            'EUR',
            'USD',
            'MXN',
            'GBP',
            'INR',
            'CAD',
            'SGD',
            'RON',
            'JPY',
            'MYR',
            'CLP',
            'PEN',
            'MAD',
            'AUD',
            'CHF',
            'BRL',
          )
          .describe('Unit of balance measurement.'),
      }).describe(
        'Payload for updating an existing balance definition, including expiry rules, rounding strategies, and constraints.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    describeRoute({
      description: 'Delete Balance definition',
      operationId: 'deleteBalanceDefinition',
      responses: {
        '204': { description: 'Successful deletion of balance definition' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete balance definition',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid', bdid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits',
    describeRoute({
      description: 'Creates balance limit and sends the created UUID along with the data',
      operationId: 'createBalanceLimit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BalanceLimitSchema) } },
          description: 'Successful creation of balance limit',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '424': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Failed Dependency Error',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create balance limits',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid', bdid: 'string.uuid' })),
    validator(
      'json',
      type({
        constraintType: type("'transaction' | 'amount'").describe(
          'Defines whether the limit applies to transaction count or amount.',
        ),
        durationUnit: type("'day' | 'week' | 'month' | 'year'").describe(
          'Unit of time for which the limit is applicable.',
        ),
        durationValue: type('number.integer').describe(
          'Number of time units for the balance limit.',
        ),
        'slidingSchedule?': type('boolean').describe(
          'Determines if the limit resets on a rolling schedule.',
        ),
        transactionType: type("'credit' | 'debit'").describe(
          'Specifies whether the limit applies to credit or debit transactions.',
        ),
        value: type('number.integer').describe(
          'Maximum allowed value for the specified constraint type.',
        ),
      }).describe('Payload for setting transaction or amount-based limits on a balance.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    describeRoute({
      description: 'Fetches balance limits and send the created UUID along with the data',
      operationId: 'getBalanceLimit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BalanceLimitSchema) } },
          description: 'Successful retrieval of balance limit',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'balance limit not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance limits',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid', bdid: 'string.uuid', blid: 'string.uuid' })),
    validator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    describeRoute({
      description: 'Updates balance limit',
      operationId: 'updateBalanceLimit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BalanceLimitSchema) } },
          description: 'Successful update of balance limit',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Updates balance limit',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid', bdid: 'string.uuid', blid: 'string.uuid' })),
    validator(
      'json',
      type({
        constraintType: type("'transaction' | 'amount'").describe(
          'Defines whether the limit applies to transaction count or amount.',
        ),
        durationUnit: type("'day' | 'week' | 'month' | 'year'").describe(
          'Unit of time for which the limit is applicable.',
        ),
        durationValue: type('number.integer').describe(
          'Number of time units for the balance limit.',
        ),
        'slidingSchedule?': type('boolean').describe(
          'Determines if the limit resets on a rolling schedule.',
        ),
        transactionType: type("'credit' | 'debit'").describe(
          'Specifies whether the limit applies to credit or debit transactions.',
        ),
        value: type('number.integer').describe(
          'Maximum allowed value for the specified constraint type.',
        ),
      }).describe(
        'Payload for updating an existing balance limit, specifying constraints on transactions or amounts.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    describeRoute({
      description: 'Delete balance limit',
      operationId: 'deleteBalanceLimit',
      responses: {
        '204': { description: 'Successful deletion of balance definition' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete balance limit',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid', bdid: 'string.uuid', blid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/contact-balances',
    describeRoute({
      description:
        'Returns contact balances for a given balance definition across all subscriptions.',
      operationId: 'getContactBalances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'balanceDefinitionId?': 'string',
                  'balances?': type(
                    type({
                      'contactId?': 'number.integer',
                      'loyaltySubscriptionId?': 'string',
                      'updatedAt?': 'string',
                      'value?': 'number',
                    }),
                  ).array(),
                  'count?': 'number.integer',
                  'loyaltyProgramId?': 'string',
                }),
              ),
            },
          },
          description: 'Successful retrieval of contact balance',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'subscription data not found for some contacts',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance list',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'query',
      type({
        'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort?': "'asc' | 'desc'",
        'sortField?': "'updatedAt' | 'value'",
        balanceDefinitionId: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/create-order',
    describeRoute({
      description: 'Returns created order',
      operationId: 'createBalanceOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  amount: type('number').describe('Order amount (must not be zero).'),
                  'balanceDefinitionId?': type('string').describe(
                    'Optional unique identifier (UUID) of the associated balance definition.',
                  ),
                  contactId: type('number.integer >= 1').describe(
                    'Unique identifier of the contact placing the order (must be ≥ 1).',
                  ),
                  createdAt: type('string').describe(
                    'RFC3339 timestamp indicating when the order was created.',
                  ),
                  dueAt: type('string').describe(
                    'RFC3339 timestamp specifying when the order is due in the future.',
                  ),
                  'expiresAt?': type('string').describe(
                    'Optional RFC3339 timestamp defining order expiration in the future.',
                  ),
                  'id?': type('string').describe('Unique identifier for the balance order.'),
                  loyaltyProgramId: type('string').describe(
                    'Unique identifier of the loyalty program associated with the order.',
                  ),
                  'meta?': type('unknown').describe('Optional metadata associated with the order.'),
                  'processedAt?': type('string').describe(
                    'Optional RFC3339 timestamp indicating when the order was processed.',
                  ),
                  'transactionid?': type('string').describe(
                    'Optional reference to the associated transaction ID.',
                  ),
                  updatedAt: type('string').describe(
                    'RFC3339 timestamp indicating the last update to the order.',
                  ),
                }).describe(
                  'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
                ),
              ),
            },
          },
          description: 'Successful creation of order',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create balance order',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        amount: type('number').describe('Order amount (must be non-zero).'),
        balanceDefinitionId: type('string').describe(
          'Unique identifier (UUID) of the associated balance definition.',
        ),
        contactId: type('number.integer >= 1').describe(
          'Unique identifier of the contact placing the order (must be ≥ 1).',
        ),
        dueAt: type('string').describe('RFC3339 timestamp specifying when the order is due.'),
        'expiresAt?': type('string').describe(
          'Optional RFC3339 timestamp defining order expiration.',
        ),
        'meta?': type('unknown').describe('Optional metadata associated with the order.'),
        source: type("'engine' | 'user'").describe('Specifies the origin of the order.'),
      }).describe('Payload for creating an order linked to a balance definition.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    describeRoute({
      description: 'Returns subscription balances',
      operationId: 'getSubscriptionBalances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'loyaltyProgramId?': type('string.uuid').describe(
                    'Unique identifier of the loyalty program.',
                  ),
                  'contactId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Unique identifier of the contact.'),
                  'balance?': type(
                    type({
                      'balanceDefinitionId?':
                        type('string.uuid').describe('Balance definition ID.'),
                      'value?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('Aggregate balance value for this definition.'),
                    }),
                  )
                    .array()
                    .describe('Aggregate balance per balance definition.'),
                }),
              ),
            },
          },
          description: 'Successful retrieval of contact balance',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get subscription balances',
      tags: ['Balance'],
    }),
    validator('param', type({ cid: 'string', pid: 'string.uuid' })),
    validator(
      'query',
      type({
        'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    describeRoute({
      description: 'Creates a balance for a contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string.uuid').describe('Unique identifier for the balance.'),
                  'amount?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe('The current amount available in the balance.'),
                  'loyaltyProgramId?': type('string.uuid').describe('Loyalty program ID.'),
                  'organizationId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Organization ID.'),
                  'contactId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Contact ID.'),
                  'balanceDefinitionId?': type('string.uuid').describe('Balance definition ID.'),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp of when the balance was created.'),
                  'expiresAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Expiration timestamp of the balance.'),
                  'consumedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp of when the balance was last consumed.'),
                }),
              ),
            },
          },
          description: 'Successful creation of balance',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'No content',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create subscription balances',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid', cid: 'string.uuid' })),
    validator(
      'json',
      type({
        balanceDefinitionId: type('string').describe(
          'Unique identifier (UUID) of the balance definition associated with the new balance.',
        ),
      }).describe('Payload for creating a new balance linked to a specific balance definition.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/transaction-history',
    describeRoute({
      description: 'Returns transaction history',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'balanceDefinitionId?': type('string').describe(
                    'Unique identifier of the associated balance definition.',
                  ),
                  'contactId?': type('number.integer').describe(
                    'Unique identifier of the contact related to the transactions.',
                  ),
                  'count?': type('number.integer').describe(
                    'Total number of transactions in the history.',
                  ),
                  'loyaltyProgramId?': type('string').describe(
                    'Unique identifier of the associated loyalty program.',
                  ),
                  'transactionHistory?': type(
                    type({
                      'amount?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The transaction amount.'),
                      'transactionType?': type("'credit' | 'debit'").describe(
                        'The type of the transaction.',
                      ),
                      'balanceExpirationDate?': type('string').describe(
                        'Expiration date of the balance associated with this transaction.',
                      ),
                      'cancelledAt?': type('string').describe(
                        'Timestamp when the transaction was canceled, if applicable.',
                      ),
                      'completedAt?': type('string').describe(
                        'Timestamp when the transaction was successfully completed.',
                      ),
                      'createdAt?': type('string').describe(
                        'Timestamp when the transaction was initiated.',
                      ),
                      'id?': type('string').describe('Unique identifier of the transaction.'),
                      'meta?': type('unknown').describe(
                        'Optional metadata associated with the transaction.',
                      ),
                      'rejectReason?': type('string').describe(
                        'Reason for rejection, if the transaction was declined.',
                      ),
                      'rejectedAt?': type('string').describe(
                        'Timestamp when the transaction was rejected.',
                      ),
                      'status?': type('string').describe(
                        'Current status of the transaction (e.g., pending, completed, rejected).',
                      ),
                    }).describe(
                      'Represents a record of a past transaction, including status and key timestamps.',
                    ),
                  )
                    .array()
                    .describe('List of past transactions associated with the balance.'),
                }).describe(
                  'Response containing transaction history details for a specific balance and contact.',
                ),
              ),
            },
          },
          description: 'Successful retrieval of transaction history',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'subscription not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get Transaction History API',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sortField?': "'createdAt'",
        'sort?': "'asc' | 'desc'",
        contactId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        balanceDefinitionId: 'string.uuid',
        'status?': "'draft' | 'completed' | 'rejected' | 'cancelled' | 'expired'",
        'transactionType?': "'credit' | 'debit'",
        'loyaltySubscriptionId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions',
    describeRoute({
      description: 'Creates new transaction and returns information',
      operationId: 'beginTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Transaction created successfully',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Transaction not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create new transaction',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        amount: type('number').describe(
          'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
        ),
        'transactionType?': type("'credit' | 'debit'").describe(
          'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
        ),
        balanceDefinitionId: type('string.uuid').describe(
          'Unique identifier (UUID) of the associated balance definition.',
        ),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
          ),
        'LoyaltySubscriptionId?': type('string').describe(
          'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
        ),
        'meta?': type('unknown').describe('Optional metadata associated with the transaction.'),
        'ttl?': type('number.integer >= 10').describe(
          'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
        ),
        'eventTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
        ),
        'autoComplete?': type('boolean').describe(
          'Whether the transaction should be automatically completed.',
        ),
        'balanceExpiryInMinutes?': type('number.integer >= 1').describe(
          'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
        ),
      }).describe(
        'Payload for creating a transaction, specifying balance details and optional expiration.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/cancel',
    describeRoute({
      description: 'Cancels transaction',
      operationId: 'cancelTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Transaction information',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'transaction not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Cancel transaction',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid', tid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/complete',
    describeRoute({
      description: 'Completes transaction',
      operationId: 'completeTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Transaction information',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'transaction not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Complete transaction',
      tags: ['Balance'],
    }),
    validator('param', type({ pid: 'string.uuid', tid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs',
    describeRoute({
      description: 'Returns list of loyalty programs',
      operationId: 'getLPList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'items?': type(LoyaltyProgramSchema).array().describe('Loyalty Program list'),
                }),
              ),
            },
          },
          description: 'Loyalty Program page',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Invalid `sort_field` parameter value.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Get loyalty program list',
      tags: ['Program'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort_field?': "'name' | 'created_at' | 'updated_at'",
        'sort?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs',
    describeRoute({
      description: 'Creates loyalty program',
      operationId: 'createNewLP',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyProgramSchema) } },
          description: 'Successfully created loyalty program.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Loyalty program name already exists.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Create loyalty program',
      tags: ['Program'],
    }),
    validator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Optional description of the loyalty program (max 256 chars).'),
        'documentId?': type('string').describe('Optional unique document ID.'),
        'meta?': type({ '[string]': 'unknown' }).describe(
          'Optional metadata related to the loyalty program.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Required name of the loyalty program (max 128 chars).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Returns loyalty program',
      operationId: 'getLoyaltyProgramInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyProgramSchema) } },
          description: 'Successfully retrieved loyalty program.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Get loyalty program Info',
      tags: ['Program'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Updates loyalty program',
      operationId: 'updateLoyaltyProgram',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyProgramSchema) } },
          description: 'Successfully updated loyalty program.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Loyalty program not found.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Loyalty program name already exists.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Update loyalty program',
      tags: ['Program'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        'description?': type('string').describe('Loyalty Program description'),
        'meta?': type({}).describe('Loyalty Program meta data'),
        name: type('string').describe('Loyalty Program name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Deletes Loyalty Program',
      operationId: 'deleteLoyaltyProgram',
      responses: {
        '204': { description: 'Successfully deleted loyalty program.' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Delete Loyalty Program',
      tags: ['Program'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Partially updates loyalty program',
      operationId: 'partiallyUpdateLoyaltyProgram',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoyaltyProgramSchema) } },
          description: 'Successfully updated loyalty program.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Loyalty program not found.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Loyalty program name already exists.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Partially update loyalty program',
      tags: ['Program'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        'description?': type('string').describe('Loyalty Program description'),
        'meta?': type({}).describe('Loyalty Program meta data'),
        'name?': type('string').describe('Loyalty Program name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid/account-info',
    describeRoute({
      description:
        'Get Information of balances, tiers, rewards and subscription members for a subscription',
      operationId: 'getParameterSubscriptionInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'balance?': type({
                    'balances?': type(
                      type({
                        'balanceDefinitionId?': type('string').describe(
                          'Unique identifier for the balance definition).',
                        ),
                        'balanceDefinitionName?': type('string').describe(
                          'Name of the balance definition.',
                        ),
                        'value?': type('number').describe('The amount of the balance.'),
                      }),
                    )
                      .array()
                      .describe('List of balance details associated with the contact.'),
                    'contactId?': type('number.integer').describe(
                      'Unique identifier of the contact.',
                    ),
                    'loyaltyProgramId?': type('string').describe(
                      'Unique identifier of the loyalty program.',
                    ),
                  }).describe('Balance details for the subscription.'),
                  'loyaltyProgramName?': type('string').describe('Name of the loyalty program.'),
                  'members?': type(
                    type({
                      'createdAt?': type('string').describe(
                        'Timestamp when the member was created.',
                      ),
                      'memberContactId?': type('number.integer').describe(
                        'Unique identifier of the member.',
                      ),
                      'updatedAt?': type('string').describe(
                        'Timestamp when the member was last updated.',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of members associated with the subscription.'),
                  'membership?': type({
                    'createdAt?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Timestamp when the subscription was created.'),
                    'loyaltySubscriptionId?': type('string').describe(
                      'Unique identifier of the loyalty subscription.',
                    ),
                    'updatedAt?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Timestamp when the subscription was last updated.'),
                  }).describe(
                    'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
                  ),
                  'reward?': type(
                    type({
                      'code?': type('string').describe('Reward code assigned to the contact.'),
                      'contactId?': type('number.integer').describe(
                        'Unique identifier of the contact.',
                      ),
                      'createdAt?': type('string').describe(
                        'Timestamp when the reward was created.',
                      ),
                      'expirationDate?': type('string').describe('Expiration date of the reward.'),
                      'id?': type('string').describe('Unique identifier of the reward.'),
                      'loyaltyProgramId?': type('string').describe(
                        'Unique identifier of the loyalty program.',
                      ),
                      'meta?': type({ '[string]': 'unknown' }).describe(
                        'Additional metadata related to the reward.',
                      ),
                      'publicDescription?': type('string').describe(
                        'Customer-facing description of the reward, as configured on the reward definition.',
                      ),
                      'rewardId?': type('string').describe(
                        'Unique identifier of the reward definition.',
                      ),
                      'rewardName?': type('string').describe(
                        'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
                      ),
                      'unit?': type
                        .enumerated(
                          'PERCENT',
                          'EUR',
                          'USD',
                          'MXN',
                          'GBP',
                          'INR',
                          'CAD',
                          'SGD',
                          'RON',
                          'JPY',
                          'MYR',
                          'CLP',
                          'PEN',
                          'MAD',
                          'AUD',
                          'CHF',
                          'BRL',
                        )
                        .describe(
                          "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
                        ),
                      'updatedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp when the reward was last updated.'),
                      'validFrom?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Date from which the voucher becomes valid.'),
                      'value?': type('number').describe(
                        "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
                      ),
                    }),
                  )
                    .array()
                    .describe('List of rewards associated with the subscription.'),
                  'tier?': type(
                    type({
                      'contactId?': type('number.integer').describe(
                        'Unique identifier of the contact.',
                      ),
                      'createdAt?': type('string').describe(
                        'Timestamp when the tier was assigned.',
                      ),
                      'groupId?': type('string').describe(
                        'Unique identifier of the group associated with the tier.',
                      ),
                      'groupName?': type('string').describe(
                        'Name of the group associated with the tier.',
                      ),
                      'loyaltyProgramId?': type('string').describe(
                        'Unique identifier of the loyalty program.',
                      ),
                      'meta?': type({ '[string]': 'unknown' }).describe(
                        'Additional metadata related to the tier.',
                      ),
                      'tierId?': type('string').describe('Unique identifier of the tier.'),
                      'tierName?': type('string').describe('Name of the tier.'),
                      'updatedAt?': type('string').describe(
                        'Timestamp when the tier was last updated',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of tier assignments for the subscription.'),
                }),
              ),
            },
          },
          description: 'Successfully retrieved subscription info.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Either `contactId` or `loyaltySubscriptionId` is invalid.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Get Subscription Data',
      tags: ['Program'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'query',
      type({
        'contactId?': 'string',
        'params?': 'string',
        'loyaltySubscriptionId?': 'string',
        'includeInternal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/contact/:cid',
    describeRoute({
      description: 'Delete subscription for a contact',
      operationId: 'deleteContactSubscription',
      responses: {
        '204': { description: 'Successfully deleted subscription.' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Invalid loyalty program or contact ID.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Subscription not found.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot delete subscription.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Delete subscription',
      tags: ['Program'],
    }),
    validator(
      'param',
      type({
        pid: 'string.uuid',
        cid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/publish',
    describeRoute({
      description: 'Publishes loyalty program',
      operationId: 'publishLoyaltyProgram',
      responses: {
        '200': { description: 'Successfully published loyalty program.' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Publish loyalty program',
      tags: ['Program'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscription-members',
    describeRoute({
      description: 'Add member to a subscription',
      operationId: 'subscribeMemberToASubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'organizationId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Unique identifier of the organization.'),
                  'ownerContactId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Unique identifier of the subscription owner.'),
                  'memberContactIds?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .array()
                    .describe('List of unique member contact IDs.'),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp when the subscription member was created.'),
                  'updatedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp when the subscription member was last updated.'),
                }),
              ),
            },
          },
          description: 'Successfully added subscription member.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot validate loyalty program and organization ID.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Owner contact cannot be added as a member.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Create subscription member',
      tags: ['Program'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        'contactId?': type('number.integer').describe(
          'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
        ),
        'loyaltySubscriptionId?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Required if ContactId is not provided, max length 64'),
        memberContactIds: type('number.integer[]')
          .and(type('unknown[] >= 1'))
          .describe('Required, each item must be greater than or equal to 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/subscription-members',
    describeRoute({
      description: 'Deletes member from a subscription',
      operationId: 'deleteContactMembers',
      responses: {
        '204': { description: 'Successfully deleted subscription member.' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Missing `memberContactIds` parameter.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Contact subscription not found.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Delete subscription member',
      tags: ['Program'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator('query', type({ memberContactIds: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscriptions',
    describeRoute({
      description: 'Subscribes to a loyalty program',
      operationId: 'subscribeToLoyaltyProgram',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'organizationId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Unique identifier of the organization.'),
                  'loyaltyProgramId?': type('string.uuid').describe(
                    'Unique identifier of the loyalty program.',
                  ),
                  'versionId?': type('number.integer').describe(
                    'Version number of the subscription.',
                  ),
                  'contactId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Unique identifier of the contact.'),
                  'loyaltySubscriptionId?': type('string').describe(
                    'Unique identifier of the subscription.',
                  ),
                  'meta?': type({ '[string]': 'unknown' }).describe(
                    'Metadata associated with the subscription.',
                  ),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp when the subscription was created.'),
                  'updatedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp when the subscription was last updated.'),
                }),
              ),
            },
          },
          description: 'Successfully created subscription.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Loyalty subscription ID is already assigned to a contact.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Invalid contact ID.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Create subscription',
      tags: ['Program'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        contactId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Required contact ID; must be greater than 0.'),
        'loyaltySubscriptionId?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Optional subscription ID (max length 64).'),
        'creationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
        ),
        'meta?': type({ '[string]': 'unknown' }).describe(
          'Optional metadata associated with the subscription.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count',
    describeRoute({
      description: 'Get code count',
      operationId: 'getCodeCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'count?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of codes'),
                }),
              ),
            },
          },
          description: 'Code count successfully fetched',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get code count',
      tags: ['Reward'],
    }),
    validator('param', type({ pid: 'string.uuid', cpid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/offers',
    describeRoute({
      description: 'Returns a reward page',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'items?': type(
                    type({
                      'createdAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp for when this reward was created'),
                      'endDate?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp for when this reward attribution ended'),
                      'id?': type('string.uuid').describe('Unique identifier for the reward'),
                      'loyaltyProgramId?': type('string.uuid').describe(
                        'Loyalty Program to which current reward is associated',
                      ),
                      'name?': type('string').describe('Name of the reward'),
                      'publicImage?': type('string').describe('Public image of the reward'),
                      'startDate?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp for when this reward attribution started'),
                      'state?': type('string').describe('State of the reward'),
                      'updatedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp for when this reward attribution was updated'),
                    }),
                  )
                    .array()
                    .describe('Items for the current reward'),
                  'totalCount?': type('number.integer').describe(
                    'Count of the associated parameter in current reward',
                  ),
                }),
              ),
            },
          },
          description: 'Reward list successfully retrieved',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '424': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Failed Dependency',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get Reward Page API',
      tags: ['Reward'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': 'string',
        'version?': "'active' | 'draft'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/offers',
    describeRoute({
      description: 'Creates a new reward in the loyalty program.',
      operationId: 'createReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string.uuid').describe('Unique identifier for the reward'),
                  'loyaltyProgramId?': type('string.uuid').describe(
                    'Loyalty program to which the reward belongs',
                  ),
                  'name?': type('string').describe('Name of the reward'),
                  'publicDescription?': type('string').describe('Public description of the reward'),
                  'publicImage?': type('string').describe('Public image URL of the reward'),
                  'publicName?': type('string').describe('Public name of the reward'),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp when the reward was created'),
                  'updatedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp when the reward was last updated'),
                }),
              ),
            },
          },
          description: 'Reward successfully created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create a reward',
      tags: ['Reward'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Internal name of the reward'),
        'publicDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Public facing description of the reward'),
        'publicImage?': type('string.url').describe('URL of the public image for the reward'),
        'publicName?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Public facing name of the reward'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/attribute',
    describeRoute({
      description: 'Create a voucher and attribute it to a specific membership.',
      operationId: 'createVoucher',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': type('string').describe('Generated code'),
                  'consumedAt?': type('string').describe(
                    'Timestamp for when this reward was consumed',
                  ),
                  'contactId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Id of the contact that attributed the reward'),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp for when this reward was created'),
                  'expirationDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Expiration date of the reward'),
                  'id?': type('string.uuid').describe('Unique identifier'),
                  'loyaltyProgramId?': type('string').describe(
                    'Loyalty Program Id to which attributed reward belongs',
                  ),
                  'meta?': type({ '[string]': 'unknown' }).describe(
                    'Additional data to define the reward',
                  ),
                  'rewardId?': type('string').describe('Unique identifier for the reward'),
                  'updatedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp for when this reward was updated'),
                  'value?': type('number').describe('Value of the selected reward config'),
                  'validFrom?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Date from which the voucher becomes valid'),
                }),
              ),
            },
          },
          description: 'Voucher successfully created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create a voucher',
      tags: ['Reward'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        'code?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Code generated to attribute reward to a contact'),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Contact to attribute the reward'),
        'expirationDate?': type('string').describe('Reward expiration date'),
        'loyaltySubscriptionId?': type('string').describe(
          'One of contactId or loyaltySubscriptionId is required',
        ),
        'meta?': type({ '[string]': 'unknown' }).describe(
          'Offer meta information (key/value object)',
        ),
        rewardId: type('string.uuid').describe('Reward id'),
        'value?': type('number >= 0.01 & number <= 99999999.99').describe(
          'Value of the selected reward config',
        ),
        'validFrom?': type('string').describe(
          "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem',
    describeRoute({
      description: 'Creates a request to redeem a voucher.',
      operationId: 'redeemVoucher',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RedeemSchema) } },
          description: 'Redeem request successfully created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '412': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Precondition Failed',
        },
        '417': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Expectation Failed',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create redeem voucher request',
      tags: ['Reward'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        'attributedRewardId?': type('string.uuid').describe(
          'Unique identifier for the attributed reward',
        ),
        'code?': type('string').describe('Redemption code for the reward'),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Unique identifier for the contact'),
        'loyaltySubscriptionId?': type('string').describe(
          'Identifier for the loyalty subscription',
        ),
        'meta?': type({ '[string]': 'unknown' }).describe(
          'Additional metadata associated with the redeem request',
        ),
        'order?': type({
          'amount?': type('number').describe('Total amount of the order'),
          'billing?': type({
            'address?': type('string').describe('Address of the user'),
            'city?': type('string').describe('City of the user'),
            'countryCode?': type('string').describe('Country code of the user'),
            'paymentMethod?': type('string').describe('Payment method opted by the user'),
            'phone?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Phone number of the user'),
            'postCode?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe("Postal Code of user's location"),
            'region?': type('string').describe('Region where user resides'),
          }).describe('Billing information for the order'),
          'contact_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unique identifier for the contact'),
          'coupons?': type('string[]').describe('List of coupon codes applied to the order'),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the order was created'),
          'email?': type('string.email').describe('Email address associated with the order'),
          'id?': type('string').describe('Unique identifier for the order'),
          'identifiers?': type({
            'ext_id?': type('string').describe('External identifier for the order'),
            'loyalty_subscription_id?': type('string').describe(
              'Identifier for the loyalty subscription',
            ),
          }).describe('Additional identifiers for the order'),
          'products?': type(
            type({
              'category?': type('string[]').describe('List of categories the product belongs to'),
              'price?': type('number').describe('Price of the product'),
              'productId?': type('string').describe('Unique identifier for the product'),
              'quantity?': type('number').describe('Quantity of the product'),
              'variantId?': type('string').describe('Identifier for the product variant'),
            }),
          )
            .array()
            .describe('List of products in the order'),
          'status?': type('string').describe('Current status of the order'),
          'storeId?': type('string').describe(
            'Identifier for the store where the order was placed',
          ),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp when the order was last updated'),
        }).describe('Order details for the redemption'),
        'rewardId?': type('string.uuid').describe('Unique identifier for the reward'),
        'ttl?': type('number.integer >= 1').describe(
          'Time to live in seconds for the redemption request',
        ),
        'autoComplete?': type('boolean').describe(
          'Whether the redemption should be automatically completed',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete',
    describeRoute({
      description: 'Completes voucher redeem request.',
      operationId: 'completeRedeemTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RedeemSchema) } },
          description: 'Voucher Redeem completed',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '412': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Precondition Failed',
        },
        '417': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Expectation Failed',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Complete redeem voucher request',
      tags: ['Reward'],
    }),
    validator('param', type({ pid: 'string.uuid', tid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/offer/programs/:pid/rewards/revoke',
    describeRoute({
      description: 'Revoke attributed vouchers.',
      operationId: 'revokeVouchers',
      responses: {
        '204': { description: 'Successful revocation of voucher' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Revoke vouchers',
      tags: ['Reward'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator('query', type({ 'attributedRewardIds?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/validate',
    describeRoute({
      description: 'Validates a reward.',
      operationId: 'validateReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'authorize?': type('boolean').describe(
                    'Boolean value to authorize a reward or not',
                  ),
                }),
              ),
            },
          },
          description: 'Reward successfully validated',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '424': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Failed Dependency',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Validate a reward',
      tags: ['Reward'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        'attributedRewardId?': type('string.uuid').describe(
          'Unique identifier for the attributed reward',
        ),
        'code?': type('string').describe('Validation code for the reward'),
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Unique identifier for the contact'),
        'loyaltySubscriptionId?': type('string').describe(
          'Identifier for the loyalty subscription',
        ),
        'pointOfSellId?': type('string').describe('Identifier for the point of sale'),
        'rewardId?': type('string.uuid').describe('Unique identifier for the reward'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/rewards/:rid',
    describeRoute({
      description: 'Returns reward information.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'attributionPerConsumer?': type('number.integer').describe(
                    'Maximum number of times a consumer can be attributed this reward',
                  ),
                  'balanceDefinitionId?': type('string.uuid').describe(
                    'Unique identifier for the balance definition',
                  ),
                  'code?': type('string').describe('Unique code for the reward'),
                  'codeCount?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Total number of codes generated'),
                  'codeGeneratorId?': type('string.uuid').describe(
                    'Unique identifier for the code generator',
                  ),
                  'codePoolId?': type('string.uuid').describe(
                    'Unique identifier for the code pool',
                  ),
                  'config?': type('string').describe('Configuration settings for the reward'),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Timestamp when the reward was created'),
                  'disabledAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Disabled date of the reward'),
                  'endDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('End date of the reward validity'),
                  'expirationDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Expiration date of the reward'),
                  'expirationModifier?': type(
                    "'startOfPeriod' | 'endOfPeriod' | 'noModification'",
                  ).describe(
                    'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
                  ),
                  'expirationUnit?': type('string').describe(
                    "Unit of time for the rewards's availability (e.g., day/week/month/year).",
                  ),
                  'expirationValue?': type('number.integer').describe(
                    'Number of days/weeks/month/year for reward expiry',
                  ),
                  'generator?': type({
                    'createdAt?': type('string').describe('Timestamp when the reward was created'),
                    'description?': type('string').describe(
                      'Public facing description of the reward',
                    ),
                    'id?': type('string.uuid').describe('Unique identifier for the reward'),
                    'name?': type('string').describe('Name of the reward'),
                    'pattern?': type('string').describe('Generated pattern'),
                    'updatedAt?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('Timestamp when the reward was created'),
                  }).describe('object'),
                  'id?': type('string.uuid').describe('Unique identifier for the reward'),
                  'limits?': type(
                    type({
                      'createdAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp when the reward limit was created'),
                      'durationUnit?': type('string').describe(
                        "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
                      ),
                      'durationValue?': type('number.integer').describe(
                        'Number of days/weeks/month/year for reward limit',
                      ),
                      'limitValue?': type('number.integer').describe('Value of the limit'),
                      'rewardLimitId?': type('string').describe(
                        'Unique identifier for the reward limit',
                      ),
                      'slidingSchedule?': type('boolean').describe(
                        'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
                      ),
                      'type?': type('string').describe('Type of reward'),
                      'updatedAt?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp when the reward limit was created'),
                    }),
                  )
                    .array()
                    .describe('Attribution / Redeem Limits for the reward'),
                  'loyaltyProgramId?': type('string.uuid').describe(
                    'Id of the loyalty program to which the current reward belongs to',
                  ),
                  'meta?': type({ '[string]': 'unknown' }).describe(
                    'Additional data for reward definition',
                  ),
                  'name?': type('string').describe('Name of the reward'),
                  'products?': type(
                    type({
                      'createdAt?': type('string').describe(
                        'Timestamp when the product was created',
                      ),
                      'imageRef?': type('string').describe('URL of the product image'),
                      'productId?': type('string').describe('Unique identifier for the product'),
                      'value?': type('string').describe('string'),
                    }),
                  )
                    .array()
                    .describe('Selected products for reward definition'),
                  'publicDescription?': type('string').describe(
                    'Public description for the reward',
                  ),
                  'publicImage?': type('string').describe('Public Image for the reward'),
                  'publicName?': type('string').describe('Public name for the reward'),
                  'redeemPerConsumer?': type('number.integer').describe(
                    'Defines the redeem limit for the consumer',
                  ),
                  'redeemRules?': type('string[]').describe('Rules defined to redeem a reward'),
                  'rewardConfigs?': type({
                    'attribution?': type('string').describe('Attribution config of the reward'),
                    'code?': type('string').describe('Code config of the reward'),
                    'value?': type('string').describe('Value config of the reward'),
                  }).describe('object'),
                  'rule?': type({
                    'condition?': RuleConditionResponseSchema.describe('Selected rule condition'),
                    'createdAt?': type('string').describe('Timestamp when the rule was created'),
                    'description?': type('string').describe('Description of the rule'),
                    'event?': type({
                      'name?': type('string').describe('Name of the event'),
                      'source?': type('string').describe('Source of the event'),
                    }).describe('Selected event in the rule'),
                    'isInternal?': type('boolean').describe(
                      "Metric to identify if it's an internal rule or not",
                    ),
                    'loyaltyProgramId?': type('string').describe(
                      'Loyalty Program id to which current rule is associated',
                    ),
                    'loyaltyVersionId?': type('number.integer').describe(
                      'Loyalty Version id to which current rule is associated',
                    ),
                    'meta?': type('unknown').describe('Additional data to define the rule'),
                    'name?': type('string').describe('Rule name'),
                    'results?': type(
                      type({
                        'action?': type('string').describe('Action for the defined rule'),
                        'parameters?': type(
                          type({
                            'name?': type('string').describe('Name of the rule'),
                            'value?': ValueResponseSchema.describe(
                              'Selected value of the parameter to define the rule',
                            ),
                          }),
                        )
                          .array()
                          .describe('Parameters to define the reward'),
                        'service?': type('string').describe(
                          'Selected service to define the reward',
                        ),
                      }),
                    )
                      .array()
                      .describe('Results of the rule definition'),
                    'ruleId?': type('string').describe('Unique identifier for the rule'),
                    'ruleType?': type('string').describe('Type of the rule'),
                    'updatedAt?': type('string').describe('Timestamp when the rule was updated'),
                  }).describe('Rule to define the reward'),
                  'startDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Start date of attribution of the reward'),
                  'subtractBalanceDefinitionId?': type('string').describe(
                    'Id of the selected balance while redeeming / attributing a reward',
                  ),
                  'subtractBalanceStrategy?': type('string').describe(
                    'Strategy of the Balance while redeeming / attributing a reward',
                  ),
                  'subtractBalanceValue?': type('number.integer').describe(
                    'Amount of balance to be selected while redeeming / attributing a reward',
                  ),
                  'subtractTotalBalance?': type('boolean').describe(
                    'Value to indicate to subtract full balance or not',
                  ),
                  'totalAttribution?': type('number.integer').describe(
                    'Defines the limit to which a consumer can attribute a reward',
                  ),
                  'totalRedeem?': type('number.integer').describe(
                    'Defines the limit to which a consumer can redeem a reward',
                  ),
                  'triggerId?': type('string').describe(
                    'Id of the Rule to be updated for that reward',
                  ),
                  'unit?': type('string').describe('Selected unit of the balance'),
                  'updatedAt?': type('string').describe(
                    'Timestamp for when this reward was last updated.',
                  ),
                  'value?': type('number').describe(
                    'Value of metric in selected config for reward definition',
                  ),
                  'valueType?': type('string').describe(
                    'Type of config selected for reward definition',
                  ),
                }),
              ),
            },
          },
          description: 'Successful retrieval of reward data',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '424': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Failed Dependency',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get reward information',
      tags: ['Reward'],
    }),
    validator('param', type({ pid: 'string.uuid', rid: 'string.uuid' })),
    validator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/vouchers',
    describeRoute({
      description: 'Get voucher for a contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'contactId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Contact id associated with the current reward'),
                  'contactRewards?': type(
                    type({
                      'code?': type('string').describe('Generated code'),
                      'consumedAt?': type('string').describe(
                        'Timestamp when the reward limit was consumed',
                      ),
                      'createdAt?': type('string').describe(
                        'Timestamp when the reward limit was created',
                      ),
                      'expirationDate?': type('string').describe('Reward expiration date'),
                      'id?': type('string').describe('Unique identifier for the contact'),
                      'meta?': type({ '[string]': 'unknown' }).describe(
                        'Additional data for the reward',
                      ),
                      'rewardId?': type('string').describe('Unique identifier for the reward'),
                      'unit?': type('string').describe(
                        'Unit of the balance selected in the reward definition',
                      ),
                      'updatedAt?': type('string').describe(
                        'Timestamp when the reward limit was updated',
                      ),
                      'value?': type('number').describe('Value of the selected reward config'),
                      'validFrom?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Date from which the voucher becomes valid'),
                    }),
                  )
                    .array()
                    .describe('List of all the rewards for current contact'),
                  'count?': type('number.integer').describe(
                    'Count of the rewards associated with the current contact',
                  ),
                  'loyaltyProgramId?': type('string').describe(
                    'Loyalty Program Id for the contact',
                  ),
                  'loyaltySubscriptionId?': type('string').describe(
                    'Loyalty Subscription Id for the contact',
                  ),
                }),
              ),
            },
          },
          description: 'Voucher list successfully retrieved',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get voucher for a contact',
      tags: ['Reward'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': "'asc' | 'desc'",
        'sortField?': "'updatedAt' | 'createdAt'",
        contactId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'metadata_key_value?': 'string',
        'rewardId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid',
    describeRoute({
      description: 'Manually assigns a tier to a specific membership.',
      operationId: 'addSubscriptionToTier',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'contactId?': type('number.integer').describe(
                    'Contact to which the tier is assigned',
                  ),
                  'createdAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'groupId?': type('string.uuid').describe(
                    'Group Id to which the tier is associated',
                  ),
                  'id?': type('string.uuid').describe('Unique identifier for the assigned tier'),
                  'loyaltyProgramId?': type('string.uuid').describe(
                    'Associated loyalty program Id',
                  ),
                  'meta?': type({ '[string]': 'unknown' }).describe('object'),
                  'updatedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                }),
              ),
            },
          },
          description: 'Tier successfully assigned to membership',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '424': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Failed Dependency',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Assign a tier',
      tags: ['Tier'],
    }),
    validator('param', type({ pid: 'string.uuid', cid: 'string.uuid', tid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups',
    describeRoute({
      description: 'Returns the list of tier groups defined within the loyalty program.',
      operationId: 'getListOfTierGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'items?': type(TierGroupSchema).array() })),
            },
          },
          description: 'Tier group list successfully retrieved',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request authentication failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'List tier groups',
      tags: ['Tier'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups',
    describeRoute({
      description:
        'Creates a new tier group in a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'createTierGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TierGroupSchema) } },
          description: 'Tier group successfully created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request is malformed',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
      },
      summary: 'Create a tier group',
      tags: ['Tier'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator(
      'json',
      type({
        'downgradeStrategy?': type(
          "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
        ).describe(
          'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
        ),
        name: type('string').describe('Name of the tier group'),
        'meta?': type({
          'isInternal?': type('boolean').describe('Indicates whether the tier group is internal.'),
          '+': 'delete',
        }).describe('Additional metadata for the tier group.'),
        'tierOrder?': type('string[]').describe(
          'Order of the tiers in the group in ascending order',
        ),
        'upgradeStrategy?': type(
          "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
        ).describe(
          'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
        ),
        'upgradeSchedule?': type({
          'durationValue?': type('number.integer').describe('Duration value for the schedule.'),
          'durationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
            'Duration unit for the schedule.',
          ),
          'durationModifier?': type("'start_of_period' | 'end_of_period'").describe(
            'Modifier for the duration.',
          ),
          'scheduledDate?': type('string').describe('Scheduled date in DD/MM format.'),
        }).describe(
          'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
        ),
        'downgradeSchedule?': type({
          'durationValue?': type('number.integer').describe('Duration value for the schedule.'),
          'durationUnit?': type("'day' | 'week' | 'month' | 'year'").describe(
            'Duration unit for the schedule.',
          ),
          'durationModifier?': type("'start_of_period' | 'end_of_period'").describe(
            'Modifier for the duration.',
          ),
          'scheduledDate?': type('string').describe('Scheduled date in DD/MM format.'),
        }).describe(
          'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    describeRoute({
      description: 'Returns tier group information.',
      operationId: 'getTierGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TierGroupSchema) } },
          description: 'Tier group information successfully retrieved',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get tier group',
      tags: ['Tier'],
    }),
    validator('param', type({ pid: 'string.uuid', gid: 'string.uuid' })),
    validator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    describeRoute({
      description:
        'Updates a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'updateTierGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TierGroupSchema) } },
          description: 'Tier group successfully updated',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request authentication failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Update tier group',
      tags: ['Tier'],
    }),
    validator('param', type({ pid: 'string.uuid', gid: 'string.uuid' })),
    validator(
      'json',
      type({
        downgradeStrategy: type(
          "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
        ).describe(
          'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
        ),
        name: type('string').describe('Name of the tier group'),
        'meta?': type({
          'isInternal?': type('boolean').describe('Indicates whether the tier group is internal.'),
          '+': 'delete',
        }).describe('Additional metadata for the tier group.'),
        tierOrder: type('string.uuid[]').describe(
          'Order of the tiers in the group in ascending order',
        ),
        upgradeStrategy: type(
          "'real_time' | 'membership_anniversary' | 'tier_anniversary'",
        ).describe(
          'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    describeRoute({
      description:
        'Deletes a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'deleteTierGroup',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'Tier group successfully deleted',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete tier group',
      tags: ['Tier'],
    }),
    validator('param', type({ pid: 'string.uuid', gid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups/:gid/tiers',
    describeRoute({
      description:
        'Creates a new tier in a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'createTierForTierGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TierSchema) } },
          description: 'Tier successfully created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create a tier',
      tags: ['Tier'],
    }),
    validator('param', type({ pid: 'string.uuid', gid: 'string.uuid' })),
    validator(
      'json',
      type({
        accessConditions: type(
          type({
            'balanceDefinitionId?': type('string.uuid').describe(
              'Balance definition identifier for accessing the tier',
            ),
            'minimumValue?': type('number.integer').describe(
              'Minimum value required to access the tier',
            ),
          }),
        ).array(),
        'imageRef?': type('string').describe('Image of the tier'),
        name: type('string').describe('Name of the tier to be created'),
        'tierRewards?': type(
          type({ 'rewardId?': type('string.uuid').describe('Reward unique identifier') }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tiers',
    describeRoute({
      description: 'Returns the list of tiers defined within the loyalty program.',
      operationId: 'getLoyaltyProgramTier',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'items?': type(TierSchema).array() })) },
          },
          description: 'Tier list successfully retrieved',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'List tiers',
      tags: ['Tier'],
    }),
    validator('param', type({ pid: 'string.uuid' })),
    validator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    describeRoute({
      description:
        'Modifies an existing tier for the specified tier group *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'updateTier',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TierSchema) } },
          description: 'Tier successfully updated',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Update tier',
      tags: ['Tier'],
    }),
    validator('param', type({ pid: 'string.uuid', tid: 'string.uuid' })),
    validator(
      'json',
      type({
        accessConditions: type(
          type({
            'balanceDefinitionId?': type('string.uuid').describe(
              'Balance definition identifier for accessing the tier',
            ),
            'minimumValue?': type('number.integer').describe(
              'Minimum value required to access the tier',
            ),
          }),
        ).array(),
        'imageRef?': type('string').describe('Image of the tier'),
        name: type('string').describe('Name of the tier to be created'),
        tierRewards: type(
          type({ 'rewardId?': type('string.uuid').describe('Reward unique identifier') }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    describeRoute({
      description:
        'Deletes a tier from a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'deleteTier',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'Tier successfully deleted',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Validation errors',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete tier',
      tags: ['Tier'],
    }),
    validator('param', type({ pid: 'string.uuid', tid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
