import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/balanceAccounts', tbValidator('json', BalanceAccountInfoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/sweeps',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String() })),
    tbValidator('json', CreateSweepConfigurationV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String(), sweepId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String(), sweepId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String(), sweepId: Type.String() })),
    tbValidator('json', UpdateSweepConfigurationV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/balanceAccounts/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/balanceAccounts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BalanceAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/paymentInstruments',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transactionRules',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        currency: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String() })),
    tbValidator('json', BalanceAccountConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String(), id: Type.String() })),
    tbValidator('json', BalanceAccountConfigurationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id/executions',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        results: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 10,
              () => 'must be >= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String() })),
    tbValidator('json', CreateRecurringTopUpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String(), topUpId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String(), topUpId: Type.String() })),
    tbValidator('json', RecurringTopUpUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId/executions',
    tbValidator('param', Type.Object({ balanceAccountId: Type.String(), sweepId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        results: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 10,
              () => 'must be >= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scope: Type.Optional(ScopeSchema),
        transferType: Type.Optional(TransferTypeSchema),
        status: Type.Optional(LimitStatusSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:id/transferLimits',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'www-authenticate': Type.Optional(Type.String()) })),
    tbValidator('json', CreateTransferLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:id/transferLimits/approve',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'www-authenticate': Type.Optional(Type.String()) })),
    tbValidator('json', ApproveTransferLimitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits/current',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scope: Type.Optional(ScopeSchema),
        transferType: Type.Optional(TransferTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    tbValidator('param', Type.Object({ id: Type.String(), transferLimitId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    tbValidator('param', Type.Object({ id: Type.String(), transferLimitId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
