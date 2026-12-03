import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const loyaltyHandler = new Hono()
  .get(
    '/loyalty/balance/programs/:pid/active-balance',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        sortField: z.literal('createdAt').exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        contactId: z.coerce.bigint().pipe(z.int64().min(1n)),
        balanceDefinitionId: z.uuid(),
        includeInternal: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(200)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sortField: z
          .enum(['name', 'created_at', 'updated_at'])
          .default('updated_at')
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        version: z.enum(['active', 'draft']).default('draft').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z
        .object({
          balanceAvailabilityDurationModifier: z
            .enum(['noModification', 'startOfPeriod', 'endOfPeriod'])
            .meta({ description: 'Defines when the balance expires within the selected duration.' })
            .exactOptional(),
          balanceAvailabilityDurationUnit: z
            .enum(['day', 'week', 'month', 'year'])
            .meta({ description: 'Unit of time for balance validity.' })
            .exactOptional(),
          balanceAvailabilityDurationValue: z
            .int()
            .meta({ description: 'Number of time units before the balance expires.' })
            .exactOptional(),
          balanceExpirationDate: z.iso
            .date()
            .meta({
              description:
                'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
            })
            .exactOptional(),
          balanceOptionAmountOvertakingStrategy: z
            .enum(['strict', 'partial'])
            .meta({
              description: 'Defines whether partial credit is allowed when reaching max balance.',
            })
            .exactOptional(),
          balanceOptionCreditRounding: z
            .enum(['lower', 'upper', 'natural'])
            .meta({ description: 'Defines rounding strategy for credit transactions.' })
            .exactOptional(),
          balanceOptionDebitRounding: z
            .enum(['lower', 'upper', 'natural'])
            .meta({ description: 'Defines rounding strategy for debit transactions.' })
            .exactOptional(),
          description: z
            .string()
            .max(256)
            .meta({ description: 'Short description of the balance definition.' })
            .exactOptional(),
          imageRef: z
            .string()
            .meta({ description: 'URL of an optional image reference.' })
            .exactOptional(),
          maxAmount: z
            .number()
            .meta({ description: 'Maximum allowable balance amount.' })
            .exactOptional(),
          maxCreditAmountLimit: z
            .number()
            .meta({ description: 'Maximum credit allowed per operation.' })
            .exactOptional(),
          maxDebitAmountLimit: z
            .number()
            .meta({ description: 'Maximum debit allowed per operation.' })
            .exactOptional(),
          meta: z
            .looseObject({
              isInternal: z
                .boolean()
                .meta({ description: 'Indicates whether the balance definition is internal.' })
                .exactOptional(),
            })
            .meta({
              description: 'Additional metadata for the balance definition.',
              examples: [{ isInternal: true }],
            })
            .exactOptional(),
          minAmount: z
            .number()
            .meta({ description: 'Minimum allowable balance amount.' })
            .exactOptional(),
          name: z.string().max(128).meta({ description: 'Name of the balance definition.' }),
          unit: z
            .enum([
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
            ])
            .meta({ description: 'Unit of balance measurement.' }),
        })
        .meta({
          description:
            'Payload for creating a new balance definition, specifying expiration rules, rounding strategies, and constraints.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    sValidator('param', z.object({ pid: z.uuid(), bdid: z.uuid() })),
    sValidator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    sValidator('param', z.object({ pid: z.uuid(), bdid: z.uuid() })),
    sValidator(
      'json',
      z
        .object({
          balanceAvailabilityDurationModifier: z
            .enum(['noModification', 'startOfPeriod', 'endOfPeriod'])
            .meta({ description: 'Defines when the balance expires within the selected duration.' })
            .exactOptional(),
          balanceAvailabilityDurationUnit: z
            .enum(['day', 'week', 'month', 'year'])
            .meta({ description: 'Unit of time for balance validity.' })
            .exactOptional(),
          balanceAvailabilityDurationValue: z
            .int()
            .meta({ description: 'Number of time units before the balance expires.' })
            .exactOptional(),
          balanceExpirationDate: z
            .string()
            .meta({ description: 'Expiration date (`dd/mm` format) or empty if not applicable.' })
            .exactOptional(),
          balanceOptionAmountOvertakingStrategy: z
            .enum(['strict', 'partial'])
            .meta({
              description: 'Defines whether partial credit is allowed when reaching max balance.',
            })
            .exactOptional(),
          balanceOptionCreditRounding: z
            .enum(['lower', 'upper', 'natural'])
            .meta({ description: 'Rounding strategy for credit transactions.' })
            .exactOptional(),
          balanceOptionDebitRounding: z
            .enum(['lower', 'upper', 'natural'])
            .meta({ description: 'Rounding strategy for debit transactions.' })
            .exactOptional(),
          description: z
            .string()
            .max(256)
            .meta({ description: 'Short description of the balance definition.' })
            .exactOptional(),
          imageRef: z
            .string()
            .meta({ description: 'URL of an optional image reference.' })
            .exactOptional(),
          maxAmount: z
            .number()
            .meta({ description: 'Maximum allowable balance amount.' })
            .exactOptional(),
          maxCreditAmountLimit: z
            .number()
            .meta({ description: 'Maximum credit allowed per operation.' })
            .exactOptional(),
          maxDebitAmountLimit: z
            .number()
            .meta({ description: 'Maximum debit allowed per operation.' })
            .exactOptional(),
          meta: z
            .looseObject({
              isInternal: z
                .boolean()
                .meta({ description: 'Indicates whether the balance definition is internal.' })
                .exactOptional(),
            })
            .meta({
              description: 'Optional metadata for the balance definition.',
              examples: [{ isInternal: true }],
            })
            .exactOptional(),
          minAmount: z
            .number()
            .meta({ description: 'Minimum allowable balance amount.' })
            .exactOptional(),
          name: z.string().max(128).meta({ description: 'Name of the balance definition.' }),
          unit: z
            .enum([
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
            ])
            .meta({ description: 'Unit of balance measurement.' }),
        })
        .meta({
          description:
            'Payload for updating an existing balance definition, including expiry rules, rounding strategies, and constraints.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    sValidator('param', z.object({ pid: z.uuid(), bdid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits',
    sValidator('param', z.object({ pid: z.uuid(), bdid: z.uuid() })),
    sValidator(
      'json',
      z
        .object({
          constraintType: z
            .enum(['transaction', 'amount'])
            .meta({
              description: 'Defines whether the limit applies to transaction count or amount.',
            }),
          durationUnit: z
            .enum(['day', 'week', 'month', 'year'])
            .meta({ description: 'Unit of time for which the limit is applicable.' }),
          durationValue: z
            .int()
            .meta({ description: 'Number of time units for the balance limit.' }),
          slidingSchedule: z
            .boolean()
            .meta({ description: 'Determines if the limit resets on a rolling schedule.' })
            .exactOptional(),
          transactionType: z
            .enum(['credit', 'debit'])
            .meta({
              description: 'Specifies whether the limit applies to credit or debit transactions.',
            }),
          value: z
            .int()
            .meta({ description: 'Maximum allowed value for the specified constraint type.' }),
        })
        .meta({
          description: 'Payload for setting transaction or amount-based limits on a balance.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    sValidator('param', z.object({ pid: z.uuid(), bdid: z.uuid(), blid: z.uuid() })),
    sValidator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    sValidator('param', z.object({ pid: z.uuid(), bdid: z.uuid(), blid: z.uuid() })),
    sValidator(
      'json',
      z
        .object({
          constraintType: z
            .enum(['transaction', 'amount'])
            .meta({
              description: 'Defines whether the limit applies to transaction count or amount.',
            }),
          durationUnit: z
            .enum(['day', 'week', 'month', 'year'])
            .meta({ description: 'Unit of time for which the limit is applicable.' }),
          durationValue: z
            .int()
            .meta({ description: 'Number of time units for the balance limit.' }),
          slidingSchedule: z
            .boolean()
            .meta({ description: 'Determines if the limit resets on a rolling schedule.' })
            .exactOptional(),
          transactionType: z
            .enum(['credit', 'debit'])
            .meta({
              description: 'Specifies whether the limit applies to credit or debit transactions.',
            }),
          value: z
            .int()
            .meta({ description: 'Maximum allowed value for the specified constraint type.' }),
        })
        .meta({
          description:
            'Payload for updating an existing balance limit, specifying constraints on transactions or amounts.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    sValidator('param', z.object({ pid: z.uuid(), bdid: z.uuid(), blid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/contact-balances',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        includeInternal: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortField: z.enum(['updatedAt', 'value']).exactOptional(),
        balanceDefinitionId: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/create-order',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z
        .object({
          amount: z.number().meta({ description: 'Order amount (must be non-zero).' }),
          balanceDefinitionId: z
            .string()
            .meta({
              description: 'Unique identifier (UUID) of the associated balance definition.',
            }),
          contactId: z
            .int()
            .min(1)
            .meta({
              description: 'Unique identifier of the contact placing the order (must be ≥ 1).',
            }),
          dueAt: z
            .string()
            .meta({ description: 'RFC3339 timestamp specifying when the order is due.' }),
          expiresAt: z
            .string()
            .meta({ description: 'Optional RFC3339 timestamp defining order expiration.' })
            .exactOptional(),
          meta: z
            .any()
            .meta({ description: 'Optional metadata associated with the order.' })
            .exactOptional(),
          source: z
            .enum(['engine', 'user'])
            .meta({ description: 'Specifies the origin of the order.' }),
        })
        .meta({ description: 'Payload for creating an order linked to a balance definition.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    sValidator('param', z.object({ cid: z.string(), pid: z.uuid() })),
    sValidator('query', z.object({ includeInternal: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    sValidator('param', z.object({ pid: z.uuid(), cid: z.uuid() })),
    sValidator(
      'json',
      z
        .object({
          balanceDefinitionId: z
            .string()
            .meta({
              description:
                'Unique identifier (UUID) of the balance definition associated with the new balance.',
            }),
        })
        .meta({
          description:
            'Payload for creating a new balance linked to a specific balance definition.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/transaction-history',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        sortField: z.literal('createdAt').default('createdAt').exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        contactId: z.coerce.bigint().pipe(z.int64().min(1n)),
        balanceDefinitionId: z.uuid(),
        status: z.enum(['draft', 'completed', 'rejected', 'cancelled', 'expired']).exactOptional(),
        transactionType: z.enum(['credit', 'debit']).exactOptional(),
        loyaltySubscriptionId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z
        .object({
          amount: z
            .number()
            .meta({
              description:
                'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
            }),
          transactionType: z
            .enum(['credit', 'debit'])
            .meta({
              description:
                'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
            })
            .exactOptional(),
          balanceDefinitionId: z
            .uuid()
            .meta({
              description: 'Unique identifier (UUID) of the associated balance definition.',
            }),
          contactId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n))
            .meta({
              description:
                'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
            })
            .exactOptional(),
          LoyaltySubscriptionId: z
            .string()
            .meta({
              description:
                'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
            })
            .exactOptional(),
          meta: z
            .any()
            .meta({ description: 'Optional metadata associated with the transaction.' })
            .exactOptional(),
          ttl: z
            .int()
            .min(10)
            .meta({
              description:
                'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
            })
            .exactOptional(),
          eventTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
            })
            .exactOptional(),
          autoComplete: z
            .boolean()
            .meta({ description: 'Whether the transaction should be automatically completed.' })
            .exactOptional(),
          balanceExpiryInMinutes: z
            .int()
            .min(1)
            .meta({
              description:
                'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Payload for creating a transaction, specifying balance details and optional expiration.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/cancel',
    sValidator('param', z.object({ pid: z.uuid(), tid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/complete',
    sValidator('param', z.object({ pid: z.uuid(), tid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort_field: z.enum(['name', 'created_at', 'updated_at']).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs',
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .max(256)
          .meta({ description: 'Optional description of the loyalty program (max 256 chars).' })
          .exactOptional(),
        documentId: z
          .string()
          .meta({ description: 'Optional unique document ID.' })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Optional metadata related to the loyalty program.' })
          .exactOptional(),
        name: z
          .string()
          .max(128)
          .meta({ description: 'Required name of the loyalty program (max 128 chars).' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/loyalty/config/programs/:pid', sValidator('param', z.object({ pid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/loyalty/config/programs/:pid',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'Loyalty Program description' })
          .exactOptional(),
        meta: z.object({}).meta({ description: 'Loyalty Program meta data' }).exactOptional(),
        name: z.string().meta({ description: 'Loyalty Program name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid',
    sValidator('param', z.object({ pid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/loyalty/config/programs/:pid',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'Loyalty Program description' })
          .exactOptional(),
        meta: z.object({}).meta({ description: 'Loyalty Program meta data' }).exactOptional(),
        name: z.string().meta({ description: 'Loyalty Program name' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid/account-info',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        contactId: z.string().exactOptional(),
        params: z.string().exactOptional(),
        loyaltySubscriptionId: z.string().exactOptional(),
        includeInternal: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/contact/:cid',
    sValidator(
      'param',
      z.object({
        pid: z.uuid(),
        cid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/publish',
    sValidator('param', z.object({ pid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscription-members',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        contactId: z
          .int()
          .meta({
            description:
              'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
          })
          .exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .max(64)
          .meta({ description: 'Required if ContactId is not provided, max length 64' })
          .exactOptional(),
        memberContactIds: z
          .array(z.int())
          .min(1)
          .meta({ description: 'Required, each item must be greater than or equal to 1' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/subscription-members',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator('query', z.object({ memberContactIds: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscriptions',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Required contact ID; must be greater than 0.' }),
        loyaltySubscriptionId: z
          .string()
          .max(64)
          .meta({ description: 'Optional subscription ID (max length 64).' })
          .exactOptional(),
        creationDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
          })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Optional metadata associated with the subscription.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count',
    sValidator('param', z.object({ pid: z.uuid(), cpid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/offers',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        state: z.string().default('all').exactOptional(),
        version: z.enum(['active', 'draft']).default('draft').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/offers',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z.string().max(128).meta({ description: 'Internal name of the reward' }),
        publicDescription: z
          .string()
          .max(500)
          .meta({ description: 'Public facing description of the reward' })
          .exactOptional(),
        publicImage: z
          .url()
          .meta({ description: 'URL of the public image for the reward' })
          .exactOptional(),
        publicName: z
          .string()
          .max(128)
          .meta({ description: 'Public facing name of the reward' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/attribute',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        code: z
          .string()
          .max(128)
          .meta({ description: 'Code generated to attribute reward to a contact' })
          .exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Contact to attribute the reward' })
          .exactOptional(),
        expirationDate: z.string().meta({ description: 'Reward expiration date' }).exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .meta({ description: 'One of contactId or loyaltySubscriptionId is required' })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Offer meta information (key/value object)' })
          .exactOptional(),
        rewardId: z.uuid().meta({ description: 'Reward id' }),
        value: z
          .number()
          .min(0.01)
          .max(99999999.99)
          .meta({ description: 'Value of the selected reward config' })
          .exactOptional(),
        validFrom: z
          .string()
          .meta({
            description:
              "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        attributedRewardId: z
          .uuid()
          .meta({ description: 'Unique identifier for the attributed reward' })
          .exactOptional(),
        code: z.string().meta({ description: 'Redemption code for the reward' }).exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Unique identifier for the contact' })
          .exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .meta({ description: 'Identifier for the loyalty subscription' })
          .exactOptional(),
        meta: z
          .record(z.string(), z.any())
          .meta({ description: 'Additional metadata associated with the redeem request' })
          .exactOptional(),
        order: z
          .object({
            amount: z.float64().meta({ description: 'Total amount of the order' }).exactOptional(),
            billing: z
              .object({
                address: z.string().meta({ description: 'Address of the user' }).exactOptional(),
                city: z.string().meta({ description: 'City of the user' }).exactOptional(),
                countryCode: z
                  .string()
                  .meta({ description: 'Country code of the user' })
                  .exactOptional(),
                paymentMethod: z
                  .string()
                  .meta({ description: 'Payment method opted by the user' })
                  .exactOptional(),
                phone: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Phone number of the user' })
                  .exactOptional(),
                postCode: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: "Postal Code of user's location" })
                  .exactOptional(),
                region: z
                  .string()
                  .meta({ description: 'Region where user resides' })
                  .exactOptional(),
              })
              .meta({ description: 'Billing information for the order' })
              .exactOptional(),
            contact_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Unique identifier for the contact' })
              .exactOptional(),
            coupons: z
              .array(z.string())
              .meta({ description: 'List of coupon codes applied to the order' })
              .exactOptional(),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp when the order was created' })
              .exactOptional(),
            email: z
              .email()
              .meta({ description: 'Email address associated with the order' })
              .exactOptional(),
            id: z.string().meta({ description: 'Unique identifier for the order' }).exactOptional(),
            identifiers: z
              .object({
                ext_id: z
                  .string()
                  .meta({ description: 'External identifier for the order' })
                  .exactOptional(),
                loyalty_subscription_id: z
                  .string()
                  .meta({ description: 'Identifier for the loyalty subscription' })
                  .exactOptional(),
              })
              .meta({ description: 'Additional identifiers for the order' })
              .exactOptional(),
            products: z
              .array(
                z.object({
                  category: z
                    .array(z.string())
                    .meta({ description: 'List of categories the product belongs to' })
                    .exactOptional(),
                  price: z.float64().meta({ description: 'Price of the product' }).exactOptional(),
                  productId: z
                    .string()
                    .meta({ description: 'Unique identifier for the product' })
                    .exactOptional(),
                  quantity: z
                    .float64()
                    .meta({ description: 'Quantity of the product' })
                    .exactOptional(),
                  variantId: z
                    .string()
                    .meta({ description: 'Identifier for the product variant' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of products in the order' })
              .exactOptional(),
            status: z.string().meta({ description: 'Current status of the order' }).exactOptional(),
            storeId: z
              .string()
              .meta({ description: 'Identifier for the store where the order was placed' })
              .exactOptional(),
            updatedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp when the order was last updated' })
              .exactOptional(),
          })
          .meta({ description: 'Order details for the redemption' })
          .exactOptional(),
        rewardId: z
          .uuid()
          .meta({ description: 'Unique identifier for the reward' })
          .exactOptional(),
        ttl: z
          .int()
          .min(1)
          .meta({ description: 'Time to live in seconds for the redemption request' })
          .exactOptional(),
        autoComplete: z
          .boolean()
          .meta({ description: 'Whether the redemption should be automatically completed' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete',
    sValidator('param', z.object({ pid: z.uuid(), tid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/offer/programs/:pid/rewards/revoke',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator('query', z.object({ attributedRewardIds: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/validate',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        attributedRewardId: z
          .uuid()
          .meta({ description: 'Unique identifier for the attributed reward' })
          .exactOptional(),
        code: z.string().meta({ description: 'Validation code for the reward' }).exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Unique identifier for the contact' })
          .exactOptional(),
        loyaltySubscriptionId: z
          .string()
          .meta({ description: 'Identifier for the loyalty subscription' })
          .exactOptional(),
        pointOfSellId: z
          .string()
          .meta({ description: 'Identifier for the point of sale' })
          .exactOptional(),
        rewardId: z
          .uuid()
          .meta({ description: 'Unique identifier for the reward' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/rewards/:rid',
    sValidator('param', z.object({ pid: z.uuid(), rid: z.uuid() })),
    sValidator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/vouchers',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        sortField: z.enum(['updatedAt', 'createdAt']).default('updatedAt').exactOptional(),
        contactId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        ),
        metadata_key_value: z.string().exactOptional(),
        rewardId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid',
    sValidator('param', z.object({ pid: z.uuid(), cid: z.uuid(), tid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        downgradeStrategy: z
          .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
          .default('real_time')
          .meta({
            description:
              'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the tier group' }),
        meta: z
          .looseObject({
            isInternal: z
              .boolean()
              .meta({ description: 'Indicates whether the tier group is internal.' })
              .exactOptional(),
          })
          .meta({
            description: 'Additional metadata for the tier group.',
            examples: [{ isInternal: true }],
          })
          .exactOptional(),
        tierOrder: z
          .array(z.string())
          .meta({ description: 'Order of the tiers in the group in ascending order' })
          .exactOptional(),
        upgradeStrategy: z
          .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
          .default('real_time')
          .meta({
            description:
              'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
          })
          .exactOptional(),
        upgradeSchedule: z
          .object({
            durationValue: z
              .int()
              .meta({ description: 'Duration value for the schedule.' })
              .exactOptional(),
            durationUnit: z
              .enum(['day', 'week', 'month', 'year'])
              .meta({ description: 'Duration unit for the schedule.' })
              .exactOptional(),
            durationModifier: z
              .enum(['start_of_period', 'end_of_period'])
              .meta({ description: 'Modifier for the duration.' })
              .exactOptional(),
            scheduledDate: z
              .string()
              .meta({ description: 'Scheduled date in DD/MM format.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
          })
          .exactOptional(),
        downgradeSchedule: z
          .object({
            durationValue: z
              .int()
              .meta({ description: 'Duration value for the schedule.' })
              .exactOptional(),
            durationUnit: z
              .enum(['day', 'week', 'month', 'year'])
              .meta({ description: 'Duration unit for the schedule.' })
              .exactOptional(),
            durationModifier: z
              .enum(['start_of_period', 'end_of_period'])
              .meta({ description: 'Modifier for the duration.' })
              .exactOptional(),
            scheduledDate: z
              .string()
              .meta({ description: 'Scheduled date in DD/MM format.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    sValidator('param', z.object({ pid: z.uuid(), gid: z.uuid() })),
    sValidator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    sValidator('param', z.object({ pid: z.uuid(), gid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        downgradeStrategy: z
          .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
          .default('real_time')
          .meta({
            description:
              'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
          }),
        name: z.string().meta({ description: 'Name of the tier group' }),
        meta: z
          .looseObject({
            isInternal: z
              .boolean()
              .meta({ description: 'Indicates whether the tier group is internal.' })
              .exactOptional(),
          })
          .meta({
            description: 'Additional metadata for the tier group.',
            examples: [{ isInternal: true }],
          })
          .exactOptional(),
        tierOrder: z
          .array(z.uuid())
          .meta({
            description: 'Order of the tiers in the group in ascending order',
            examples: [[]],
          }),
        upgradeStrategy: z
          .enum(['real_time', 'membership_anniversary', 'tier_anniversary'])
          .default('real_time')
          .meta({
            description:
              'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    sValidator('param', z.object({ pid: z.uuid(), gid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups/:gid/tiers',
    sValidator('param', z.object({ pid: z.uuid(), gid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        accessConditions: z.array(
          z.object({
            balanceDefinitionId: z
              .uuid()
              .meta({ description: 'Balance definition identifier for accessing the tier' })
              .exactOptional(),
            minimumValue: z
              .int()
              .meta({ description: 'Minimum value required to access the tier' })
              .exactOptional(),
          }),
        ),
        imageRef: z.string().meta({ description: 'Image of the tier' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the tier to be created' }),
        tierRewards: z
          .array(
            z.object({
              rewardId: z.uuid().meta({ description: 'Reward unique identifier' }).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tiers',
    sValidator('param', z.object({ pid: z.uuid() })),
    sValidator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    sValidator('param', z.object({ pid: z.uuid(), tid: z.uuid() })),
    sValidator(
      'json',
      z.object({
        accessConditions: z.array(
          z.object({
            balanceDefinitionId: z
              .uuid()
              .meta({ description: 'Balance definition identifier for accessing the tier' })
              .exactOptional(),
            minimumValue: z
              .int()
              .meta({ description: 'Minimum value required to access the tier' })
              .exactOptional(),
          }),
        ),
        imageRef: z.string().meta({ description: 'Image of the tier' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the tier to be created' }),
        tierRewards: z.array(
          z.object({
            rewardId: z.uuid().meta({ description: 'Reward unique identifier' }).exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    sValidator('param', z.object({ pid: z.uuid(), tid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
