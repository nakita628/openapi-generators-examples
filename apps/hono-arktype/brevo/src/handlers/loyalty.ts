import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const loyaltyHandler = new Hono()
  .get(
    '/loyalty/balance/programs/:pid/active-balance',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', bdid: 'string.uuid' })),
    sValidator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    sValidator('param', type({ pid: 'string.uuid', bdid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', bdid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits',
    sValidator('param', type({ pid: 'string.uuid', bdid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', bdid: 'string.uuid', blid: 'string.uuid' })),
    sValidator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    sValidator('param', type({ pid: 'string.uuid', bdid: 'string.uuid', blid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', bdid: 'string.uuid', blid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/contact-balances',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ cid: 'string', pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', cid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', tid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/complete',
    sValidator('param', type({ pid: 'string.uuid', tid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs',
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/config/programs/:pid',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/loyalty/config/programs/:pid',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscription-members',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator('query', type({ memberContactIds: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscriptions',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', cpid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/offers',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', tid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/offer/programs/:pid/rewards/revoke',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator('query', type({ 'attributedRewardIds?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/validate',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', rid: 'string.uuid' })),
    sValidator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/vouchers',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', cid: 'string.uuid', tid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups',
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', gid: 'string.uuid' })),
    sValidator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    sValidator('param', type({ pid: 'string.uuid', gid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', gid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups/:gid/tiers',
    sValidator('param', type({ pid: 'string.uuid', gid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid' })),
    sValidator('query', type({ 'version?': "'active' | 'draft'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    sValidator('param', type({ pid: 'string.uuid', tid: 'string.uuid' })),
    sValidator(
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
    sValidator('param', type({ pid: 'string.uuid', tid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
