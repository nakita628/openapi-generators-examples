import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const loyaltyHandler = new Hono()
  .get(
    '/loyalty/balance/programs/:pid/active-balance',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        sortField: v.optional(v.literal('createdAt')),
        sort: v.optional(v.picklist(['asc', 'desc'])),
        contactId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        balanceDefinitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        includeInternal: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sortField: v.optional(v.picklist(['name', 'created_at', 'updated_at']), 'updated_at'),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        version: v.optional(v.picklist(['active', 'draft']), 'draft'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          balanceAvailabilityDurationModifier: v.optional(
            v.pipe(
              v.picklist(['noModification', 'startOfPeriod', 'endOfPeriod']),
              v.description('Defines when the balance expires within the selected duration.'),
            ),
          ),
          balanceAvailabilityDurationUnit: v.optional(
            v.pipe(
              v.picklist(['day', 'week', 'month', 'year']),
              v.description('Unit of time for balance validity.'),
            ),
          ),
          balanceAvailabilityDurationValue: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of time units before the balance expires.'),
            ),
          ),
          balanceExpirationDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
              ),
            ),
          ),
          balanceOptionAmountOvertakingStrategy: v.optional(
            v.pipe(
              v.picklist(['strict', 'partial']),
              v.description('Defines whether partial credit is allowed when reaching max balance.'),
            ),
          ),
          balanceOptionCreditRounding: v.optional(
            v.pipe(
              v.picklist(['lower', 'upper', 'natural']),
              v.description('Defines rounding strategy for credit transactions.'),
            ),
          ),
          balanceOptionDebitRounding: v.optional(
            v.pipe(
              v.picklist(['lower', 'upper', 'natural']),
              v.description('Defines rounding strategy for debit transactions.'),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(256)),
              v.description('Short description of the balance definition.'),
            ),
          ),
          imageRef: v.optional(
            v.pipe(v.string(), v.description('URL of an optional image reference.')),
          ),
          maxAmount: v.optional(
            v.pipe(v.number(), v.description('Maximum allowable balance amount.')),
          ),
          maxCreditAmountLimit: v.optional(
            v.pipe(v.number(), v.description('Maximum credit allowed per operation.')),
          ),
          maxDebitAmountLimit: v.optional(
            v.pipe(v.number(), v.description('Maximum debit allowed per operation.')),
          ),
          meta: v.optional(
            v.pipe(
              v.partial(
                v.looseObject({
                  isInternal: v.pipe(
                    v.boolean(),
                    v.description('Indicates whether the balance definition is internal.'),
                  ),
                }),
              ),
              v.description('Additional metadata for the balance definition.'),
              v.metadata({ examples: [{ isInternal: true }] }),
            ),
          ),
          minAmount: v.optional(
            v.pipe(v.number(), v.description('Minimum allowable balance amount.')),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Name of the balance definition.'),
          ),
          unit: v.pipe(
            v.picklist([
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
            ]),
            v.description('Unit of balance measurement.'),
          ),
        }),
        v.description(
          'Payload for creating a new balance definition, specifying expiration rules, rounding strategies, and constraints.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        bdid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        bdid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          balanceAvailabilityDurationModifier: v.optional(
            v.pipe(
              v.picklist(['noModification', 'startOfPeriod', 'endOfPeriod']),
              v.description('Defines when the balance expires within the selected duration.'),
            ),
          ),
          balanceAvailabilityDurationUnit: v.optional(
            v.pipe(
              v.picklist(['day', 'week', 'month', 'year']),
              v.description('Unit of time for balance validity.'),
            ),
          ),
          balanceAvailabilityDurationValue: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of time units before the balance expires.'),
            ),
          ),
          balanceExpirationDate: v.optional(
            v.pipe(
              v.string(),
              v.description('Expiration date (`dd/mm` format) or empty if not applicable.'),
            ),
          ),
          balanceOptionAmountOvertakingStrategy: v.optional(
            v.pipe(
              v.picklist(['strict', 'partial']),
              v.description('Defines whether partial credit is allowed when reaching max balance.'),
            ),
          ),
          balanceOptionCreditRounding: v.optional(
            v.pipe(
              v.picklist(['lower', 'upper', 'natural']),
              v.description('Rounding strategy for credit transactions.'),
            ),
          ),
          balanceOptionDebitRounding: v.optional(
            v.pipe(
              v.picklist(['lower', 'upper', 'natural']),
              v.description('Rounding strategy for debit transactions.'),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(256)),
              v.description('Short description of the balance definition.'),
            ),
          ),
          imageRef: v.optional(
            v.pipe(v.string(), v.description('URL of an optional image reference.')),
          ),
          maxAmount: v.optional(
            v.pipe(v.number(), v.description('Maximum allowable balance amount.')),
          ),
          maxCreditAmountLimit: v.optional(
            v.pipe(v.number(), v.description('Maximum credit allowed per operation.')),
          ),
          maxDebitAmountLimit: v.optional(
            v.pipe(v.number(), v.description('Maximum debit allowed per operation.')),
          ),
          meta: v.optional(
            v.pipe(
              v.partial(
                v.looseObject({
                  isInternal: v.pipe(
                    v.boolean(),
                    v.description('Indicates whether the balance definition is internal.'),
                  ),
                }),
              ),
              v.description('Optional metadata for the balance definition.'),
              v.metadata({ examples: [{ isInternal: true }] }),
            ),
          ),
          minAmount: v.optional(
            v.pipe(v.number(), v.description('Minimum allowable balance amount.')),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Name of the balance definition.'),
          ),
          unit: v.pipe(
            v.picklist([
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
            ]),
            v.description('Unit of balance measurement.'),
          ),
        }),
        v.description(
          'Payload for updating an existing balance definition, including expiry rules, rounding strategies, and constraints.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        bdid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        bdid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          constraintType: v.pipe(
            v.picklist(['transaction', 'amount']),
            v.description('Defines whether the limit applies to transaction count or amount.'),
          ),
          durationUnit: v.pipe(
            v.picklist(['day', 'week', 'month', 'year']),
            v.description('Unit of time for which the limit is applicable.'),
          ),
          durationValue: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of time units for the balance limit.'),
          ),
          slidingSchedule: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Determines if the limit resets on a rolling schedule.'),
            ),
          ),
          transactionType: v.pipe(
            v.picklist(['credit', 'debit']),
            v.description('Specifies whether the limit applies to credit or debit transactions.'),
          ),
          value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum allowed value for the specified constraint type.'),
          ),
        }),
        v.description('Payload for setting transaction or amount-based limits on a balance.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        bdid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        blid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        bdid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        blid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          constraintType: v.pipe(
            v.picklist(['transaction', 'amount']),
            v.description('Defines whether the limit applies to transaction count or amount.'),
          ),
          durationUnit: v.pipe(
            v.picklist(['day', 'week', 'month', 'year']),
            v.description('Unit of time for which the limit is applicable.'),
          ),
          durationValue: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of time units for the balance limit.'),
          ),
          slidingSchedule: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Determines if the limit resets on a rolling schedule.'),
            ),
          ),
          transactionType: v.pipe(
            v.picklist(['credit', 'debit']),
            v.description('Specifies whether the limit applies to credit or debit transactions.'),
          ),
          value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum allowed value for the specified constraint type.'),
          ),
        }),
        v.description(
          'Payload for updating an existing balance limit, specifying constraints on transactions or amounts.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        bdid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        blid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/contact-balances',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        includeInternal: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        sort: v.optional(v.picklist(['asc', 'desc'])),
        sortField: v.optional(v.picklist(['updatedAt', 'value'])),
        balanceDefinitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/create-order',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          amount: v.pipe(v.number(), v.description('Order amount (must be non-zero).')),
          balanceDefinitionId: v.pipe(
            v.string(),
            v.description('Unique identifier (UUID) of the associated balance definition.'),
          ),
          contactId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Unique identifier of the contact placing the order (must be ≥ 1).'),
          ),
          dueAt: v.pipe(
            v.string(),
            v.description('RFC3339 timestamp specifying when the order is due.'),
          ),
          expiresAt: v.optional(
            v.pipe(
              v.string(),
              v.description('Optional RFC3339 timestamp defining order expiration.'),
            ),
          ),
          meta: v.optional(
            v.pipe(v.any(), v.description('Optional metadata associated with the order.')),
          ),
          source: v.pipe(
            v.picklist(['engine', 'user']),
            v.description('Specifies the origin of the order.'),
          ),
        }),
        v.description('Payload for creating an order linked to a balance definition.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    sValidator(
      'param',
      v.object({
        cid: v.string(),
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          includeInternal: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        cid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          balanceDefinitionId: v.pipe(
            v.string(),
            v.description(
              'Unique identifier (UUID) of the balance definition associated with the new balance.',
            ),
          ),
        }),
        v.description(
          'Payload for creating a new balance linked to a specific balance definition.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/transaction-history',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        sortField: v.optional(v.literal('createdAt'), 'createdAt'),
        sort: v.optional(v.picklist(['asc', 'desc'])),
        contactId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        balanceDefinitionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.optional(v.picklist(['draft', 'completed', 'rejected', 'cancelled', 'expired'])),
        transactionType: v.optional(v.picklist(['credit', 'debit'])),
        loyaltySubscriptionId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          amount: v.pipe(
            v.number(),
            v.description(
              'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
            ),
          ),
          transactionType: v.optional(
            v.pipe(
              v.picklist(['credit', 'debit']),
              v.description(
                'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
              ),
            ),
          ),
          balanceDefinitionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier (UUID) of the associated balance definition.'),
          ),
          contactId: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
              ),
              v.description(
                'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
              ),
            ),
          ),
          LoyaltySubscriptionId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
              ),
            ),
          ),
          meta: v.optional(
            v.pipe(v.any(), v.description('Optional metadata associated with the transaction.')),
          ),
          ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(10)),
              v.description(
                'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
              ),
            ),
          ),
          eventTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
              ),
            ),
          ),
          autoComplete: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether the transaction should be automatically completed.'),
            ),
          ),
          balanceExpiryInMinutes: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1)),
              v.description(
                'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
              ),
            ),
          ),
        }),
        v.description(
          'Payload for creating a transaction, specifying balance details and optional expiration.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/cancel',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/complete',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort_field: v.picklist(['name', 'created_at', 'updated_at']),
          sort: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs',
    sValidator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('Optional description of the loyalty program (max 256 chars).'),
          ),
        ),
        documentId: v.optional(v.pipe(v.string(), v.description('Optional unique document ID.'))),
        meta: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('Optional metadata related to the loyalty program.'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Required name of the loyalty program (max 128 chars).'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/config/programs/:pid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        description: v.optional(v.pipe(v.string(), v.description('Loyalty Program description'))),
        meta: v.optional(v.pipe(v.object({}), v.description('Loyalty Program meta data'))),
        name: v.pipe(v.string(), v.description('Loyalty Program name')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/loyalty/config/programs/:pid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Loyalty Program description')),
          meta: v.pipe(v.object({}), v.description('Loyalty Program meta data')),
          name: v.pipe(v.string(), v.description('Loyalty Program name')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid/account-info',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          contactId: v.string(),
          params: v.string(),
          loyaltySubscriptionId: v.string(),
          includeInternal: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/contact/:cid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        cid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/publish',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscription-members',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        contactId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
            ),
          ),
        ),
        loyaltySubscriptionId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('Required if ContactId is not provided, max length 64'),
          ),
        ),
        memberContactIds: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1)),
          v.description('Required, each item must be greater than or equal to 1'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/subscription-members',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.object({ memberContactIds: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscriptions',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        contactId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description('Required contact ID; must be greater than 0.'),
        ),
        loyaltySubscriptionId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('Optional subscription ID (max length 64).'),
          ),
        ),
        creationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
            ),
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('Optional metadata associated with the subscription.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        cpid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/offers',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        state: v.optional(v.string(), 'all'),
        version: v.optional(v.picklist(['active', 'draft']), 'draft'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/offers',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Internal name of the reward'),
        ),
        publicDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('Public facing description of the reward'),
          ),
        ),
        publicImage: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of the public image for the reward'),
          ),
        ),
        publicName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Public facing name of the reward'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/attribute',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Code generated to attribute reward to a contact'),
          ),
        ),
        contactId: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description('Contact to attribute the reward'),
          ),
        ),
        expirationDate: v.optional(v.pipe(v.string(), v.description('Reward expiration date'))),
        loyaltySubscriptionId: v.optional(
          v.pipe(
            v.string(),
            v.description('One of contactId or loyaltySubscriptionId is required'),
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('Offer meta information (key/value object)'),
          ),
        ),
        rewardId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Reward id'),
        ),
        value: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0.01), v.maxValue(99999999.99)),
            v.description('Value of the selected reward config'),
          ),
        ),
        validFrom: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          attributedRewardId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier for the attributed reward'),
          ),
          code: v.pipe(v.string(), v.description('Redemption code for the reward')),
          contactId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description('Unique identifier for the contact'),
          ),
          loyaltySubscriptionId: v.pipe(
            v.string(),
            v.description('Identifier for the loyalty subscription'),
          ),
          meta: v.pipe(
            v.record(v.string(), v.any()),
            v.description('Additional metadata associated with the redeem request'),
          ),
          order: v.pipe(
            v.partial(
              v.object({
                amount: v.pipe(v.number(), v.description('Total amount of the order')),
                billing: v.pipe(
                  v.partial(
                    v.object({
                      address: v.pipe(v.string(), v.description('Address of the user')),
                      city: v.pipe(v.string(), v.description('City of the user')),
                      countryCode: v.pipe(v.string(), v.description('Country code of the user')),
                      paymentMethod: v.pipe(
                        v.string(),
                        v.description('Payment method opted by the user'),
                      ),
                      phone: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description('Phone number of the user'),
                      ),
                      postCode: v.pipe(
                        v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        v.description("Postal Code of user's location"),
                      ),
                      region: v.pipe(v.string(), v.description('Region where user resides')),
                    }),
                  ),
                  v.description('Billing information for the order'),
                ),
                contact_id: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('Unique identifier for the contact'),
                ),
                coupons: v.pipe(
                  v.array(v.string()),
                  v.description('List of coupon codes applied to the order'),
                ),
                createdAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp when the order was created'),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address associated with the order'),
                ),
                id: v.pipe(v.string(), v.description('Unique identifier for the order')),
                identifiers: v.pipe(
                  v.partial(
                    v.object({
                      ext_id: v.pipe(
                        v.string(),
                        v.description('External identifier for the order'),
                      ),
                      loyalty_subscription_id: v.pipe(
                        v.string(),
                        v.description('Identifier for the loyalty subscription'),
                      ),
                    }),
                  ),
                  v.description('Additional identifiers for the order'),
                ),
                products: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        category: v.pipe(
                          v.array(v.string()),
                          v.description('List of categories the product belongs to'),
                        ),
                        price: v.pipe(v.number(), v.description('Price of the product')),
                        productId: v.pipe(
                          v.string(),
                          v.description('Unique identifier for the product'),
                        ),
                        quantity: v.pipe(v.number(), v.description('Quantity of the product')),
                        variantId: v.pipe(
                          v.string(),
                          v.description('Identifier for the product variant'),
                        ),
                      }),
                    ),
                  ),
                  v.description('List of products in the order'),
                ),
                status: v.pipe(v.string(), v.description('Current status of the order')),
                storeId: v.pipe(
                  v.string(),
                  v.description('Identifier for the store where the order was placed'),
                ),
                updatedAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Timestamp when the order was last updated'),
                ),
              }),
            ),
            v.description('Order details for the redemption'),
          ),
          rewardId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier for the reward'),
          ),
          ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Time to live in seconds for the redemption request'),
          ),
          autoComplete: v.pipe(
            v.boolean(),
            v.description('Whether the redemption should be automatically completed'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tid: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/offer/programs/:pid/rewards/revoke',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ attributedRewardIds: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/validate',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          attributedRewardId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier for the attributed reward'),
          ),
          code: v.pipe(v.string(), v.description('Validation code for the reward')),
          contactId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description('Unique identifier for the contact'),
          ),
          loyaltySubscriptionId: v.pipe(
            v.string(),
            v.description('Identifier for the loyalty subscription'),
          ),
          pointOfSellId: v.pipe(v.string(), v.description('Identifier for the point of sale')),
          rewardId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier for the reward'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/rewards/:rid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        rid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/vouchers',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        sortField: v.optional(v.picklist(['updatedAt', 'createdAt']), 'updatedAt'),
        contactId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        metadata_key_value: v.optional(v.string()),
        rewardId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        cid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        downgradeStrategy: v.pipe(
          v.optional(
            v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
            'real_time',
          ),
          v.description(
            'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the tier group')),
        meta: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                isInternal: v.pipe(
                  v.boolean(),
                  v.description('Indicates whether the tier group is internal.'),
                ),
              }),
            ),
            v.description('Additional metadata for the tier group.'),
            v.metadata({ examples: [{ isInternal: true }] }),
          ),
        ),
        tierOrder: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Order of the tiers in the group in ascending order'),
          ),
        ),
        upgradeStrategy: v.pipe(
          v.optional(
            v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
            'real_time',
          ),
          v.description(
            'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
          ),
        ),
        upgradeSchedule: v.optional(
          v.pipe(
            v.partial(
              v.object({
                durationValue: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Duration value for the schedule.'),
                ),
                durationUnit: v.pipe(
                  v.picklist(['day', 'week', 'month', 'year']),
                  v.description('Duration unit for the schedule.'),
                ),
                durationModifier: v.pipe(
                  v.picklist(['start_of_period', 'end_of_period']),
                  v.description('Modifier for the duration.'),
                ),
                scheduledDate: v.pipe(v.string(), v.description('Scheduled date in DD/MM format.')),
              }),
            ),
            v.description(
              'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
            ),
          ),
        ),
        downgradeSchedule: v.optional(
          v.pipe(
            v.partial(
              v.object({
                durationValue: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Duration value for the schedule.'),
                ),
                durationUnit: v.pipe(
                  v.picklist(['day', 'week', 'month', 'year']),
                  v.description('Duration unit for the schedule.'),
                ),
                durationModifier: v.pipe(
                  v.picklist(['start_of_period', 'end_of_period']),
                  v.description('Modifier for the duration.'),
                ),
                scheduledDate: v.pipe(v.string(), v.description('Scheduled date in DD/MM format.')),
              }),
            ),
            v.description(
              'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        gid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        gid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        downgradeStrategy: v.pipe(
          v.optional(
            v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
            'real_time',
          ),
          v.description(
            'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the tier group')),
        meta: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                isInternal: v.pipe(
                  v.boolean(),
                  v.description('Indicates whether the tier group is internal.'),
                ),
              }),
            ),
            v.description('Additional metadata for the tier group.'),
            v.metadata({ examples: [{ isInternal: true }] }),
          ),
        ),
        tierOrder: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Order of the tiers in the group in ascending order'),
          v.metadata({ examples: [[]] }),
        ),
        upgradeStrategy: v.pipe(
          v.optional(
            v.picklist(['real_time', 'membership_anniversary', 'tier_anniversary']),
            'real_time',
          ),
          v.description(
            'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        gid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups/:gid/tiers',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        gid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        accessConditions: v.array(
          v.partial(
            v.object({
              balanceDefinitionId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Balance definition identifier for accessing the tier'),
              ),
              minimumValue: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Minimum value required to access the tier'),
              ),
            }),
          ),
        ),
        imageRef: v.optional(v.pipe(v.string(), v.description('Image of the tier'))),
        name: v.pipe(v.string(), v.description('Name of the tier to be created')),
        tierRewards: v.optional(
          v.array(
            v.partial(
              v.object({
                rewardId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Reward unique identifier'),
                ),
              }),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tiers',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ version: v.optional(v.picklist(['active', 'draft']), 'draft') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        accessConditions: v.array(
          v.partial(
            v.object({
              balanceDefinitionId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Balance definition identifier for accessing the tier'),
              ),
              minimumValue: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Minimum value required to access the tier'),
              ),
            }),
          ),
        ),
        imageRef: v.optional(v.pipe(v.string(), v.description('Image of the tier'))),
        name: v.pipe(v.string(), v.description('Name of the tier to be created')),
        tierRewards: v.array(
          v.partial(
            v.object({
              rewardId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Reward unique identifier'),
              ),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
