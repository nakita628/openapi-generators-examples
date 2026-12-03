import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ModifySubaccountRequestSchema,
  NewSubaccountRequestSchema,
  TransferBalanceOrCreditRequestSchema,
  TransferNumberRequestSchema,
} from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/:api_key/balance-transfers',
    tbValidator('param', Type.Object({ api_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String(),
        end_date: Type.Optional(Type.String()),
        subaccount: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/balance-transfers',
    tbValidator('param', Type.Object({ api_key: Type.String() })),
    tbValidator('json', TransferBalanceOrCreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/credit-transfers',
    tbValidator('param', Type.Object({ api_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String(),
        end_date: Type.Optional(Type.String()),
        subaccount: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/credit-transfers',
    tbValidator('param', Type.Object({ api_key: Type.String() })),
    tbValidator('json', TransferBalanceOrCreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts',
    tbValidator('param', Type.Object({ api_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/subaccounts',
    tbValidator('param', Type.Object({ api_key: Type.String() })),
    tbValidator('json', NewSubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts/:subaccount_key',
    tbValidator('param', Type.Object({ api_key: Type.String(), subaccount_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:api_key/subaccounts/:subaccount_key',
    tbValidator('param', Type.Object({ api_key: Type.String(), subaccount_key: Type.String() })),
    tbValidator('json', ModifySubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/transfer-number',
    tbValidator('param', Type.Object({ api_key: Type.String() })),
    tbValidator('json', TransferNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
