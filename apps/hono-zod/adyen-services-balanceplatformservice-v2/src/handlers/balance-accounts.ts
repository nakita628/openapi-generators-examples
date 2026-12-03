import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ balanceAccountId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/sweeps',
    sValidator('param', z.object({ balanceAccountId: z.string() })),
    sValidator('json', CreateSweepConfigurationV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    sValidator('param', z.object({ balanceAccountId: z.string(), sweepId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    sValidator('param', z.object({ balanceAccountId: z.string(), sweepId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    sValidator('param', z.object({ balanceAccountId: z.string(), sweepId: z.string() })),
    sValidator('json', UpdateSweepConfigurationV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/balanceAccounts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/balanceAccounts/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', BalanceAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/paymentInstruments',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transactionRules',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    sValidator('param', z.object({ balanceAccountId: z.string() })),
    sValidator(
      'query',
      z.object({
        currency: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    sValidator('param', z.object({ balanceAccountId: z.string() })),
    sValidator('json', BalanceAccountConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    sValidator('param', z.object({ balanceAccountId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    sValidator('param', z.object({ balanceAccountId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    sValidator('param', z.object({ balanceAccountId: z.string(), id: z.string() })),
    sValidator('json', BalanceAccountConfigurationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id/executions',
    sValidator('param', z.object({ balanceAccountId: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        results: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(10),
          )
          .exactOptional(),
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    sValidator('param', z.object({ balanceAccountId: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    sValidator('param', z.object({ balanceAccountId: z.string() })),
    sValidator('json', CreateRecurringTopUpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    sValidator('param', z.object({ balanceAccountId: z.string(), topUpId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    sValidator('param', z.object({ balanceAccountId: z.string(), topUpId: z.string() })),
    sValidator('json', RecurringTopUpUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId/executions',
    sValidator('param', z.object({ balanceAccountId: z.string(), sweepId: z.string() })),
    sValidator(
      'query',
      z.object({
        results: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(10),
          )
          .default(10)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        scope: ScopeSchema.exactOptional(),
        transferType: TransferTypeSchema.exactOptional(),
        status: LimitStatusSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:id/transferLimits',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'www-authenticate': z.string().exactOptional() })),
    sValidator('json', CreateTransferLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:id/transferLimits/approve',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'www-authenticate': z.string().exactOptional() })),
    sValidator('json', ApproveTransferLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits/current',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        scope: ScopeSchema.exactOptional(),
        transferType: TransferTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    sValidator('param', z.object({ id: z.string(), transferLimitId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    sValidator('param', z.object({ id: z.string(), transferLimitId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
