import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BalanceAccountInfoSchema,
  BalanceAccountUpdateRequestSchema,
  CreateSweepConfigurationV2Schema,
  UpdateSweepConfigurationV2Schema,
  ApproveTransferLimitRequestSchema,
  BalanceAccountConfigurationRequestSchema,
  BalanceAccountConfigurationUpdateSchema,
  CreateRecurringTopUpSchema,
  CreateTransferLimitRequestSchema,
  LimitStatusSchema,
  RecurringTopUpUpdateSchema,
  ScopeSchema,
  TransferTypeSchema,
} from '../components'

export const balanceAccountsHandler = new Hono()
  .post('/balanceAccounts', sValidator('json', BalanceAccountInfoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps',
    sValidator('param', v.object({ balanceAccountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/sweeps',
    sValidator('param', v.object({ balanceAccountId: v.string() })),
    sValidator('json', CreateSweepConfigurationV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    sValidator('param', v.object({ balanceAccountId: v.string(), sweepId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    sValidator('param', v.object({ balanceAccountId: v.string(), sweepId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    sValidator('param', v.object({ balanceAccountId: v.string(), sweepId: v.string() })),
    sValidator('json', UpdateSweepConfigurationV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/balanceAccounts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/balanceAccounts/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BalanceAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/paymentInstruments',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          status: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transactionRules',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    sValidator('param', v.object({ balanceAccountId: v.string() })),
    sValidator(
      'query',
      v.object({
        currency: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    sValidator('param', v.object({ balanceAccountId: v.string() })),
    sValidator('json', BalanceAccountConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    sValidator('param', v.object({ balanceAccountId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    sValidator('param', v.object({ balanceAccountId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    sValidator('param', v.object({ balanceAccountId: v.string(), id: v.string() })),
    sValidator('json', BalanceAccountConfigurationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id/executions',
    sValidator('param', v.object({ balanceAccountId: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        results: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 10, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(10),
          ),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    sValidator('param', v.object({ balanceAccountId: v.string() })),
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
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    sValidator('param', v.object({ balanceAccountId: v.string() })),
    sValidator('json', CreateRecurringTopUpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    sValidator('param', v.object({ balanceAccountId: v.string(), topUpId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    sValidator('param', v.object({ balanceAccountId: v.string(), topUpId: v.string() })),
    sValidator('json', RecurringTopUpUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId/executions',
    sValidator('param', v.object({ balanceAccountId: v.string(), sweepId: v.string() })),
    sValidator(
      'query',
      v.object({
        results: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(10),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          scope: ScopeSchema,
          transferType: TransferTypeSchema,
          status: LimitStatusSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:id/transferLimits',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'www-authenticate': v.string() }))),
    sValidator('json', CreateTransferLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:id/transferLimits/approve',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'www-authenticate': v.string() }))),
    sValidator('json', ApproveTransferLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits/current',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ scope: ScopeSchema, transferType: TransferTypeSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    sValidator('param', v.object({ id: v.string(), transferLimitId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    sValidator('param', v.object({ id: v.string(), transferLimitId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
