import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z
                  .object({
                    count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Total number of active balances.' })
                      .exactOptional(),
                    loyaltyProgramId: z
                      .uuid()
                      .meta({ description: 'Unique identifier of the loyalty program.' })
                      .exactOptional(),
                    contactId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Unique identifier of the contact.' })
                      .exactOptional(),
                    balanceDefinitionId: z
                      .uuid()
                      .meta({ description: 'Unique identifier of the balance definition.' })
                      .exactOptional(),
                    activeBalances: z
                      .array(
                        z.object({
                          id: z
                            .uuid()
                            .meta({ description: 'Unique identifier of the balance entry.' })
                            .exactOptional(),
                          amount: z
                            .float32()
                            .meta({ description: 'Current balance amount.' })
                            .exactOptional(),
                          createdAt: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Timestamp when the balance was created.' })
                            .exactOptional(),
                          expiresAt: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description: 'Timestamp when the balance expires (if applicable).',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of active balances.' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Active balance response for a specific contact and balance definition.',
                  }),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    describeRoute({
      description: 'Returns balance definition page',
      operationId: 'getBalanceDefinitionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  items: z
                    .array(BalanceDefinitionSchema)
                    .meta({ description: 'list of balance definitions' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid(), bdid: z.uuid() })),
    validator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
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
    validator('param', z.object({ pid: z.uuid(), bdid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid(), bdid: z.uuid() })),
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
    validator('param', z.object({ pid: z.uuid(), bdid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid(), bdid: z.uuid(), blid: z.uuid() })),
    validator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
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
    validator('param', z.object({ pid: z.uuid(), bdid: z.uuid(), blid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid(), bdid: z.uuid(), blid: z.uuid() })),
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
                z.object({
                  balanceDefinitionId: z.string().exactOptional(),
                  balances: z
                    .array(
                      z.object({
                        contactId: z.int().exactOptional(),
                        loyaltySubscriptionId: z.string().exactOptional(),
                        updatedAt: z.string().exactOptional(),
                        value: z.number().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  count: z.int().exactOptional(),
                  loyaltyProgramId: z.string().exactOptional(),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    describeRoute({
      description: 'Returns created order',
      operationId: 'createBalanceOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    amount: z.number().meta({ description: 'Order amount (must not be zero).' }),
                    balanceDefinitionId: z
                      .string()
                      .meta({
                        description:
                          'Optional unique identifier (UUID) of the associated balance definition.',
                      })
                      .exactOptional(),
                    contactId: z
                      .int()
                      .min(1)
                      .meta({
                        description:
                          'Unique identifier of the contact placing the order (must be ≥ 1).',
                      }),
                    createdAt: z
                      .string()
                      .meta({
                        description: 'RFC3339 timestamp indicating when the order was created.',
                      }),
                    dueAt: z
                      .string()
                      .meta({
                        description:
                          'RFC3339 timestamp specifying when the order is due in the future.',
                      }),
                    expiresAt: z
                      .string()
                      .meta({
                        description:
                          'Optional RFC3339 timestamp defining order expiration in the future.',
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for the balance order.' })
                      .exactOptional(),
                    loyaltyProgramId: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of the loyalty program associated with the order.',
                      }),
                    meta: z
                      .any()
                      .meta({ description: 'Optional metadata associated with the order.' })
                      .exactOptional(),
                    processedAt: z
                      .string()
                      .meta({
                        description:
                          'Optional RFC3339 timestamp indicating when the order was processed.',
                      })
                      .exactOptional(),
                    transactionid: z
                      .string()
                      .meta({ description: 'Optional reference to the associated transaction ID.' })
                      .exactOptional(),
                    updatedAt: z
                      .string()
                      .meta({
                        description: 'RFC3339 timestamp indicating the last update to the order.',
                      }),
                  })
                  .meta({
                    description:
                      'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
                  }),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    describeRoute({
      description: 'Returns subscription balances',
      operationId: 'getSubscriptionBalances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  loyaltyProgramId: z
                    .uuid()
                    .meta({ description: 'Unique identifier of the loyalty program.' })
                    .exactOptional(),
                  contactId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Unique identifier of the contact.' })
                    .exactOptional(),
                  balance: z
                    .array(
                      z.object({
                        balanceDefinitionId: z
                          .uuid()
                          .meta({ description: 'Balance definition ID.' })
                          .exactOptional(),
                        value: z
                          .float32()
                          .meta({ description: 'Aggregate balance value for this definition.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Aggregate balance per balance definition.' })
                    .exactOptional(),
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
    validator('param', z.object({ cid: z.string(), pid: z.uuid() })),
    validator('query', z.object({ includeInternal: z.stringbool().exactOptional() })),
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
                z.object({
                  id: z
                    .uuid()
                    .meta({ description: 'Unique identifier for the balance.' })
                    .exactOptional(),
                  amount: z
                    .float32()
                    .meta({ description: 'The current amount available in the balance.' })
                    .exactOptional(),
                  loyaltyProgramId: z
                    .uuid()
                    .meta({ description: 'Loyalty program ID.' })
                    .exactOptional(),
                  organizationId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Organization ID.' })
                    .exactOptional(),
                  contactId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Contact ID.' })
                    .exactOptional(),
                  balanceDefinitionId: z
                    .uuid()
                    .meta({ description: 'Balance definition ID.' })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp of when the balance was created.' })
                    .exactOptional(),
                  expiresAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Expiration timestamp of the balance.' })
                    .exactOptional(),
                  consumedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp of when the balance was last consumed.' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid(), cid: z.uuid() })),
    validator(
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
    describeRoute({
      description: 'Returns transaction history',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    balanceDefinitionId: z
                      .string()
                      .meta({
                        description: 'Unique identifier of the associated balance definition.',
                      })
                      .exactOptional(),
                    contactId: z
                      .int()
                      .meta({
                        description:
                          'Unique identifier of the contact related to the transactions.',
                      })
                      .exactOptional(),
                    count: z
                      .int()
                      .meta({ description: 'Total number of transactions in the history.' })
                      .exactOptional(),
                    loyaltyProgramId: z
                      .string()
                      .meta({ description: 'Unique identifier of the associated loyalty program.' })
                      .exactOptional(),
                    transactionHistory: z
                      .array(
                        z
                          .object({
                            amount: z
                              .float32()
                              .meta({ description: 'The transaction amount.' })
                              .exactOptional(),
                            transactionType: z
                              .enum(['credit', 'debit'])
                              .meta({ description: 'The type of the transaction.' })
                              .exactOptional(),
                            balanceExpirationDate: z
                              .string()
                              .meta({
                                description:
                                  'Expiration date of the balance associated with this transaction.',
                              })
                              .exactOptional(),
                            cancelledAt: z
                              .string()
                              .meta({
                                description:
                                  'Timestamp when the transaction was canceled, if applicable.',
                              })
                              .exactOptional(),
                            completedAt: z
                              .string()
                              .meta({
                                description:
                                  'Timestamp when the transaction was successfully completed.',
                              })
                              .exactOptional(),
                            createdAt: z
                              .string()
                              .meta({
                                description: 'Timestamp when the transaction was initiated.',
                              })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({ description: 'Unique identifier of the transaction.' })
                              .exactOptional(),
                            meta: z
                              .any()
                              .meta({
                                description: 'Optional metadata associated with the transaction.',
                              })
                              .exactOptional(),
                            rejectReason: z
                              .string()
                              .meta({
                                description:
                                  'Reason for rejection, if the transaction was declined.',
                              })
                              .exactOptional(),
                            rejectedAt: z
                              .string()
                              .meta({ description: 'Timestamp when the transaction was rejected.' })
                              .exactOptional(),
                            status: z
                              .string()
                              .meta({
                                description:
                                  'Current status of the transaction (e.g., pending, completed, rejected).',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents a record of a past transaction, including status and key timestamps.',
                          }),
                      )
                      .meta({
                        description: 'List of past transactions associated with the balance.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Response containing transaction history details for a specific balance and contact.',
                  }),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid(), tid: z.uuid() })),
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
    validator('param', z.object({ pid: z.uuid(), tid: z.uuid() })),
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
                z.object({
                  items: z
                    .array(LoyaltyProgramSchema)
                    .meta({ description: 'Loyalty Program list' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid() })),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid() })),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    describeRoute({
      description:
        'Get Information of balances, tiers, rewards and subscription members for a subscription',
      operationId: 'getParameterSubscriptionInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  balance: z
                    .object({
                      balances: z
                        .array(
                          z.object({
                            balanceDefinitionId: z
                              .string()
                              .meta({
                                description: 'Unique identifier for the balance definition).',
                              })
                              .exactOptional(),
                            balanceDefinitionName: z
                              .string()
                              .meta({ description: 'Name of the balance definition.' })
                              .exactOptional(),
                            value: z
                              .number()
                              .meta({ description: 'The amount of the balance.' })
                              .exactOptional(),
                          }),
                        )
                        .meta({
                          description: 'List of balance details associated with the contact.',
                        })
                        .exactOptional(),
                      contactId: z
                        .int()
                        .meta({ description: 'Unique identifier of the contact.' })
                        .exactOptional(),
                      loyaltyProgramId: z
                        .string()
                        .meta({ description: 'Unique identifier of the loyalty program.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Balance details for the subscription.' })
                    .exactOptional(),
                  loyaltyProgramName: z
                    .string()
                    .meta({ description: 'Name of the loyalty program.' })
                    .exactOptional(),
                  members: z
                    .array(
                      z.object({
                        createdAt: z
                          .string()
                          .meta({ description: 'Timestamp when the member was created.' })
                          .exactOptional(),
                        memberContactId: z
                          .int()
                          .meta({ description: 'Unique identifier of the member.' })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({ description: 'Timestamp when the member was last updated.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of members associated with the subscription.' })
                    .exactOptional(),
                  membership: z
                    .object({
                      createdAt: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Timestamp when the subscription was created.' })
                        .exactOptional(),
                      loyaltySubscriptionId: z
                        .string()
                        .meta({ description: 'Unique identifier of the loyalty subscription.' })
                        .exactOptional(),
                      updatedAt: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Timestamp when the subscription was last updated.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
                    })
                    .exactOptional(),
                  reward: z
                    .array(
                      z.object({
                        code: z
                          .string()
                          .meta({ description: 'Reward code assigned to the contact.' })
                          .exactOptional(),
                        contactId: z
                          .int()
                          .meta({ description: 'Unique identifier of the contact.' })
                          .exactOptional(),
                        createdAt: z
                          .string()
                          .meta({ description: 'Timestamp when the reward was created.' })
                          .exactOptional(),
                        expirationDate: z
                          .string()
                          .meta({ description: 'Expiration date of the reward.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the reward.' })
                          .exactOptional(),
                        loyaltyProgramId: z
                          .string()
                          .meta({ description: 'Unique identifier of the loyalty program.' })
                          .exactOptional(),
                        meta: z
                          .record(z.string(), z.any())
                          .meta({ description: 'Additional metadata related to the reward.' })
                          .exactOptional(),
                        publicDescription: z
                          .string()
                          .meta({
                            description:
                              'Customer-facing description of the reward, as configured on the reward definition.',
                          })
                          .exactOptional(),
                        rewardId: z
                          .string()
                          .meta({ description: 'Unique identifier of the reward definition.' })
                          .exactOptional(),
                        rewardName: z
                          .string()
                          .meta({
                            description:
                              'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
                          })
                          .exactOptional(),
                        unit: z
                          .enum([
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
                          ])
                          .meta({
                            description:
                              "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
                          })
                          .exactOptional(),
                        updatedAt: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Timestamp when the reward was last updated.' })
                          .exactOptional(),
                        validFrom: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Date from which the voucher becomes valid.' })
                          .exactOptional(),
                        value: z
                          .number()
                          .meta({
                            description:
                              "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of rewards associated with the subscription.' })
                    .exactOptional(),
                  tier: z
                    .array(
                      z.object({
                        contactId: z
                          .int()
                          .meta({ description: 'Unique identifier of the contact.' })
                          .exactOptional(),
                        createdAt: z
                          .string()
                          .meta({ description: 'Timestamp when the tier was assigned.' })
                          .exactOptional(),
                        groupId: z
                          .string()
                          .meta({
                            description: 'Unique identifier of the group associated with the tier.',
                          })
                          .exactOptional(),
                        groupName: z
                          .string()
                          .meta({ description: 'Name of the group associated with the tier.' })
                          .exactOptional(),
                        loyaltyProgramId: z
                          .string()
                          .meta({ description: 'Unique identifier of the loyalty program.' })
                          .exactOptional(),
                        meta: z
                          .record(z.string(), z.any())
                          .meta({ description: 'Additional metadata related to the tier.' })
                          .exactOptional(),
                        tierId: z
                          .string()
                          .meta({ description: 'Unique identifier of the tier.' })
                          .exactOptional(),
                        tierName: z
                          .string()
                          .meta({ description: 'Name of the tier.' })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({ description: 'Timestamp when the tier was last updated' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of tier assignments for the subscription.' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid() })),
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
                z.object({
                  organizationId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Unique identifier of the organization.' })
                    .exactOptional(),
                  ownerContactId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Unique identifier of the subscription owner.' })
                    .exactOptional(),
                  memberContactIds: z
                    .array(
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                    )
                    .meta({ description: 'List of unique member contact IDs.' })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp when the subscription member was created.' })
                    .exactOptional(),
                  updatedAt: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description: 'Timestamp when the subscription member was last updated.',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid() })),
    validator('query', z.object({ memberContactIds: z.string() })),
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
                z.object({
                  organizationId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Unique identifier of the organization.' })
                    .exactOptional(),
                  loyaltyProgramId: z
                    .uuid()
                    .meta({ description: 'Unique identifier of the loyalty program.' })
                    .exactOptional(),
                  versionId: z
                    .int()
                    .meta({ description: 'Version number of the subscription.' })
                    .exactOptional(),
                  contactId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Unique identifier of the contact.' })
                    .exactOptional(),
                  loyaltySubscriptionId: z
                    .string()
                    .meta({ description: 'Unique identifier of the subscription.' })
                    .exactOptional(),
                  meta: z
                    .record(z.string(), z.any())
                    .meta({ description: 'Metadata associated with the subscription.' })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp when the subscription was created.' })
                    .exactOptional(),
                  updatedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp when the subscription was last updated.' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    describeRoute({
      description: 'Get code count',
      operationId: 'getCodeCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of codes' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid(), cpid: z.uuid() })),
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
                z.object({
                  items: z
                    .array(
                      z.object({
                        createdAt: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Timestamp for when this reward was created' })
                          .exactOptional(),
                        endDate: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Timestamp for when this reward attribution ended' })
                          .exactOptional(),
                        id: z
                          .uuid()
                          .meta({ description: 'Unique identifier for the reward' })
                          .exactOptional(),
                        loyaltyProgramId: z
                          .uuid()
                          .meta({
                            description: 'Loyalty Program to which current reward is associated',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the reward' })
                          .exactOptional(),
                        publicImage: z
                          .string()
                          .meta({ description: 'Public image of the reward' })
                          .exactOptional(),
                        startDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'Timestamp for when this reward attribution started',
                          })
                          .exactOptional(),
                        state: z
                          .string()
                          .meta({ description: 'State of the reward' })
                          .exactOptional(),
                        updatedAt: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'Timestamp for when this reward attribution was updated',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Items for the current reward' })
                    .exactOptional(),
                  totalCount: z
                    .int()
                    .meta({ description: 'Count of the associated parameter in current reward' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    describeRoute({
      description: 'Creates a new reward in the loyalty program.',
      operationId: 'createReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .uuid()
                    .meta({ description: 'Unique identifier for the reward' })
                    .exactOptional(),
                  loyaltyProgramId: z
                    .uuid()
                    .meta({ description: 'Loyalty program to which the reward belongs' })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
                  publicDescription: z
                    .string()
                    .meta({ description: 'Public description of the reward' })
                    .exactOptional(),
                  publicImage: z
                    .string()
                    .meta({ description: 'Public image URL of the reward' })
                    .exactOptional(),
                  publicName: z
                    .string()
                    .meta({ description: 'Public name of the reward' })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp when the reward was created' })
                    .exactOptional(),
                  updatedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp when the reward was last updated' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    describeRoute({
      description: 'Create a voucher and attribute it to a specific membership.',
      operationId: 'createVoucher',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  code: z.string().meta({ description: 'Generated code' }).exactOptional(),
                  consumedAt: z
                    .string()
                    .meta({ description: 'Timestamp for when this reward was consumed' })
                    .exactOptional(),
                  contactId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Id of the contact that attributed the reward' })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp for when this reward was created' })
                    .exactOptional(),
                  expirationDate: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Expiration date of the reward' })
                    .exactOptional(),
                  id: z.uuid().meta({ description: 'Unique identifier' }).exactOptional(),
                  loyaltyProgramId: z
                    .string()
                    .meta({ description: 'Loyalty Program Id to which attributed reward belongs' })
                    .exactOptional(),
                  meta: z
                    .record(z.string(), z.any())
                    .meta({ description: 'Additional data to define the reward' })
                    .exactOptional(),
                  rewardId: z
                    .string()
                    .meta({ description: 'Unique identifier for the reward' })
                    .exactOptional(),
                  updatedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp for when this reward was updated' })
                    .exactOptional(),
                  value: z
                    .number()
                    .meta({ description: 'Value of the selected reward config' })
                    .exactOptional(),
                  validFrom: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Date from which the voucher becomes valid' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Voucher successfully created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(z.string()) } },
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid(), tid: z.string() })),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator('query', z.object({ attributedRewardIds: z.string().exactOptional() })),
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
                z.object({
                  authorize: z
                    .boolean()
                    .meta({ description: 'Boolean value to authorize a reward or not' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    describeRoute({
      description: 'Returns reward information.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  attributionPerConsumer: z
                    .int()
                    .meta({
                      description:
                        'Maximum number of times a consumer can be attributed this reward',
                    })
                    .exactOptional(),
                  balanceDefinitionId: z
                    .uuid()
                    .meta({ description: 'Unique identifier for the balance definition' })
                    .exactOptional(),
                  code: z
                    .string()
                    .meta({ description: 'Unique code for the reward' })
                    .exactOptional(),
                  codeCount: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Total number of codes generated' })
                    .exactOptional(),
                  codeGeneratorId: z
                    .uuid()
                    .meta({ description: 'Unique identifier for the code generator' })
                    .exactOptional(),
                  codePoolId: z
                    .uuid()
                    .meta({ description: 'Unique identifier for the code pool' })
                    .exactOptional(),
                  config: z
                    .string()
                    .meta({ description: 'Configuration settings for the reward' })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Timestamp when the reward was created' })
                    .exactOptional(),
                  disabledAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Disabled date of the reward' })
                    .exactOptional(),
                  endDate: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'End date of the reward validity' })
                    .exactOptional(),
                  expirationDate: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Expiration date of the reward' })
                    .exactOptional(),
                  expirationModifier: z
                    .enum(['startOfPeriod', 'endOfPeriod', 'noModification'])
                    .default('noModification')
                    .meta({
                      description:
                        'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
                    })
                    .exactOptional(),
                  expirationUnit: z
                    .string()
                    .meta({
                      description:
                        "Unit of time for the rewards's availability (e.g., day/week/month/year).",
                    })
                    .exactOptional(),
                  expirationValue: z
                    .int()
                    .meta({ description: 'Number of days/weeks/month/year for reward expiry' })
                    .exactOptional(),
                  generator: z
                    .object({
                      createdAt: z
                        .string()
                        .meta({ description: 'Timestamp when the reward was created' })
                        .exactOptional(),
                      description: z
                        .string()
                        .meta({ description: 'Public facing description of the reward' })
                        .exactOptional(),
                      id: z
                        .uuid()
                        .meta({ description: 'Unique identifier for the reward' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
                      pattern: z
                        .string()
                        .meta({ description: 'Generated pattern' })
                        .exactOptional(),
                      updatedAt: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Timestamp when the reward was created' })
                        .exactOptional(),
                    })
                    .meta({ description: 'object' })
                    .exactOptional(),
                  id: z
                    .uuid()
                    .meta({ description: 'Unique identifier for the reward' })
                    .exactOptional(),
                  limits: z
                    .array(
                      z.object({
                        createdAt: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Timestamp when the reward limit was created' })
                          .exactOptional(),
                        durationUnit: z
                          .string()
                          .meta({
                            description:
                              "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
                          })
                          .exactOptional(),
                        durationValue: z
                          .int()
                          .meta({ description: 'Number of days/weeks/month/year for reward limit' })
                          .exactOptional(),
                        limitValue: z
                          .int()
                          .meta({ description: 'Value of the limit' })
                          .exactOptional(),
                        rewardLimitId: z
                          .string()
                          .meta({ description: 'Unique identifier for the reward limit' })
                          .exactOptional(),
                        slidingSchedule: z
                          .boolean()
                          .meta({
                            description:
                              'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
                          })
                          .exactOptional(),
                        type: z.string().meta({ description: 'Type of reward' }).exactOptional(),
                        updatedAt: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Timestamp when the reward limit was created' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Attribution / Redeem Limits for the reward' })
                    .exactOptional(),
                  loyaltyProgramId: z
                    .uuid()
                    .meta({
                      description:
                        'Id of the loyalty program to which the current reward belongs to',
                    })
                    .exactOptional(),
                  meta: z
                    .record(z.string(), z.any())
                    .meta({ description: 'Additional data for reward definition' })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Name of the reward' }).exactOptional(),
                  products: z
                    .array(
                      z.object({
                        createdAt: z
                          .string()
                          .meta({ description: 'Timestamp when the product was created' })
                          .exactOptional(),
                        imageRef: z
                          .string()
                          .meta({ description: 'URL of the product image' })
                          .exactOptional(),
                        productId: z
                          .string()
                          .meta({ description: 'Unique identifier for the product' })
                          .exactOptional(),
                        value: z.string().meta({ description: 'string' }).exactOptional(),
                      }),
                    )
                    .meta({ description: 'Selected products for reward definition' })
                    .exactOptional(),
                  publicDescription: z
                    .string()
                    .meta({ description: 'Public description for the reward' })
                    .exactOptional(),
                  publicImage: z
                    .string()
                    .meta({ description: 'Public Image for the reward' })
                    .exactOptional(),
                  publicName: z
                    .string()
                    .meta({ description: 'Public name for the reward' })
                    .exactOptional(),
                  redeemPerConsumer: z
                    .int()
                    .meta({ description: 'Defines the redeem limit for the consumer' })
                    .exactOptional(),
                  redeemRules: z
                    .array(z.string())
                    .meta({ description: 'Rules defined to redeem a reward' })
                    .exactOptional(),
                  rewardConfigs: z
                    .object({
                      attribution: z
                        .string()
                        .meta({ description: 'Attribution config of the reward' })
                        .exactOptional(),
                      code: z
                        .string()
                        .meta({ description: 'Code config of the reward' })
                        .exactOptional(),
                      value: z
                        .string()
                        .meta({ description: 'Value config of the reward' })
                        .exactOptional(),
                    })
                    .meta({ description: 'object' })
                    .exactOptional(),
                  rule: z
                    .object({
                      condition: RuleConditionResponseSchema.meta({
                        description: 'Selected rule condition',
                      }).exactOptional(),
                      createdAt: z
                        .string()
                        .meta({ description: 'Timestamp when the rule was created' })
                        .exactOptional(),
                      description: z
                        .string()
                        .meta({ description: 'Description of the rule' })
                        .exactOptional(),
                      event: z
                        .object({
                          name: z
                            .string()
                            .meta({ description: 'Name of the event' })
                            .exactOptional(),
                          source: z
                            .string()
                            .meta({ description: 'Source of the event' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Selected event in the rule' })
                        .exactOptional(),
                      isInternal: z
                        .boolean()
                        .meta({ description: "Metric to identify if it's an internal rule or not" })
                        .exactOptional(),
                      loyaltyProgramId: z
                        .string()
                        .meta({
                          description: 'Loyalty Program id to which current rule is associated',
                        })
                        .exactOptional(),
                      loyaltyVersionId: z
                        .int()
                        .meta({
                          description: 'Loyalty Version id to which current rule is associated',
                        })
                        .exactOptional(),
                      meta: z
                        .any()
                        .meta({ description: 'Additional data to define the rule' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'Rule name' }).exactOptional(),
                      results: z
                        .array(
                          z.object({
                            action: z
                              .string()
                              .meta({ description: 'Action for the defined rule' })
                              .exactOptional(),
                            parameters: z
                              .array(
                                z.object({
                                  name: z
                                    .string()
                                    .meta({ description: 'Name of the rule' })
                                    .exactOptional(),
                                  value: ValueResponseSchema.meta({
                                    description:
                                      'Selected value of the parameter to define the rule',
                                  }).exactOptional(),
                                }),
                              )
                              .meta({ description: 'Parameters to define the reward' })
                              .exactOptional(),
                            service: z
                              .string()
                              .meta({ description: 'Selected service to define the reward' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Results of the rule definition' })
                        .exactOptional(),
                      ruleId: z
                        .string()
                        .meta({ description: 'Unique identifier for the rule' })
                        .exactOptional(),
                      ruleType: z
                        .string()
                        .meta({ description: 'Type of the rule' })
                        .exactOptional(),
                      updatedAt: z
                        .string()
                        .meta({ description: 'Timestamp when the rule was updated' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Rule to define the reward' })
                    .exactOptional(),
                  startDate: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Start date of attribution of the reward' })
                    .exactOptional(),
                  subtractBalanceDefinitionId: z
                    .string()
                    .meta({
                      description:
                        'Id of the selected balance while redeeming / attributing a reward',
                    })
                    .exactOptional(),
                  subtractBalanceStrategy: z
                    .string()
                    .meta({
                      description: 'Strategy of the Balance while redeeming / attributing a reward',
                    })
                    .exactOptional(),
                  subtractBalanceValue: z
                    .int()
                    .meta({
                      description:
                        'Amount of balance to be selected while redeeming / attributing a reward',
                    })
                    .exactOptional(),
                  subtractTotalBalance: z
                    .boolean()
                    .meta({ description: 'Value to indicate to subtract full balance or not' })
                    .exactOptional(),
                  totalAttribution: z
                    .int()
                    .meta({
                      description: 'Defines the limit to which a consumer can attribute a reward',
                    })
                    .exactOptional(),
                  totalRedeem: z
                    .int()
                    .meta({
                      description: 'Defines the limit to which a consumer can redeem a reward',
                    })
                    .exactOptional(),
                  triggerId: z
                    .string()
                    .meta({ description: 'Id of the Rule to be updated for that reward' })
                    .exactOptional(),
                  unit: z
                    .string()
                    .meta({ description: 'Selected unit of the balance' })
                    .exactOptional(),
                  updatedAt: z
                    .string()
                    .meta({ description: 'Timestamp for when this reward was last updated.' })
                    .exactOptional(),
                  value: z
                    .float64()
                    .meta({
                      description: 'Value of metric in selected config for reward definition',
                    })
                    .exactOptional(),
                  valueType: z
                    .string()
                    .meta({ description: 'Type of config selected for reward definition' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid(), rid: z.uuid() })),
    validator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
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
                z.object({
                  contactId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Contact id associated with the current reward' })
                    .exactOptional(),
                  contactRewards: z
                    .array(
                      z.object({
                        code: z.string().meta({ description: 'Generated code' }).exactOptional(),
                        consumedAt: z
                          .string()
                          .meta({ description: 'Timestamp when the reward limit was consumed' })
                          .exactOptional(),
                        createdAt: z
                          .string()
                          .meta({ description: 'Timestamp when the reward limit was created' })
                          .exactOptional(),
                        expirationDate: z
                          .string()
                          .meta({ description: 'Reward expiration date' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier for the contact' })
                          .exactOptional(),
                        meta: z
                          .record(z.string(), z.any())
                          .meta({ description: 'Additional data for the reward' })
                          .exactOptional(),
                        rewardId: z
                          .string()
                          .meta({ description: 'Unique identifier for the reward' })
                          .exactOptional(),
                        unit: z
                          .string()
                          .meta({
                            description: 'Unit of the balance selected in the reward definition',
                          })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({ description: 'Timestamp when the reward limit was updated' })
                          .exactOptional(),
                        value: z
                          .number()
                          .meta({ description: 'Value of the selected reward config' })
                          .exactOptional(),
                        validFrom: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Date from which the voucher becomes valid' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of all the rewards for current contact' })
                    .exactOptional(),
                  count: z
                    .int()
                    .meta({
                      description: 'Count of the rewards associated with the current contact',
                    })
                    .exactOptional(),
                  loyaltyProgramId: z
                    .string()
                    .meta({ description: 'Loyalty Program Id for the contact' })
                    .exactOptional(),
                  loyaltySubscriptionId: z
                    .string()
                    .meta({ description: 'Loyalty Subscription Id for the contact' })
                    .exactOptional(),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    describeRoute({
      description: 'Manually assigns a tier to a specific membership.',
      operationId: 'addSubscriptionToTier',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  contactId: z
                    .int()
                    .meta({ description: 'Contact to which the tier is assigned' })
                    .exactOptional(),
                  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
                  groupId: z
                    .uuid()
                    .meta({ description: 'Group Id to which the tier is associated' })
                    .exactOptional(),
                  id: z
                    .uuid()
                    .meta({ description: 'Unique identifier for the assigned tier' })
                    .exactOptional(),
                  loyaltyProgramId: z
                    .uuid()
                    .meta({ description: 'Associated loyalty program Id' })
                    .exactOptional(),
                  meta: z
                    .record(z.string(), z.any())
                    .meta({ description: 'object' })
                    .exactOptional(),
                  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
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
    validator('param', z.object({ pid: z.uuid(), cid: z.uuid(), tid: z.uuid() })),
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
              schema: resolver(z.object({ items: z.array(TierGroupSchema).exactOptional() })),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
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
    validator('param', z.object({ pid: z.uuid(), gid: z.uuid() })),
    validator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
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
    validator('param', z.object({ pid: z.uuid(), gid: z.uuid() })),
    validator(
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
    describeRoute({
      description:
        'Deletes a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'deleteTierGroup',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(z.string()) } },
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
    validator('param', z.object({ pid: z.uuid(), gid: z.uuid() })),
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
    validator('param', z.object({ pid: z.uuid(), gid: z.uuid() })),
    validator(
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
    describeRoute({
      description: 'Returns the list of tiers defined within the loyalty program.',
      operationId: 'getLoyaltyProgramTier',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ items: z.array(TierSchema).exactOptional() })),
            },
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
    validator('param', z.object({ pid: z.uuid() })),
    validator(
      'query',
      z.object({ version: z.enum(['active', 'draft']).default('draft').exactOptional() }),
    ),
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
    validator('param', z.object({ pid: z.uuid(), tid: z.uuid() })),
    validator(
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
    describeRoute({
      description:
        'Deletes a tier from a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'deleteTier',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(z.string()) } },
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
    validator('param', z.object({ pid: z.uuid(), tid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
