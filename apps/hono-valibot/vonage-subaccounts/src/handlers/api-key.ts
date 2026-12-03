import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ModifySubaccountRequestSchema,
  NewSubaccountRequestSchema,
  TransferBalanceOrCreditRequestSchema,
  TransferNumberRequestSchema,
} from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/:api_key/balance-transfers',
    sValidator('param', v.object({ api_key: v.string() })),
    sValidator(
      'query',
      v.object({
        start_date: v.string(),
        end_date: v.optional(v.string()),
        subaccount: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/balance-transfers',
    sValidator('param', v.object({ api_key: v.string() })),
    sValidator('json', TransferBalanceOrCreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/credit-transfers',
    sValidator('param', v.object({ api_key: v.string() })),
    sValidator(
      'query',
      v.object({
        start_date: v.string(),
        end_date: v.optional(v.string()),
        subaccount: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/credit-transfers',
    sValidator('param', v.object({ api_key: v.string() })),
    sValidator('json', TransferBalanceOrCreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:api_key/subaccounts', sValidator('param', v.object({ api_key: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:api_key/subaccounts',
    sValidator('param', v.object({ api_key: v.string() })),
    sValidator('json', NewSubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts/:subaccount_key',
    sValidator('param', v.object({ api_key: v.string(), subaccount_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:api_key/subaccounts/:subaccount_key',
    sValidator('param', v.object({ api_key: v.string(), subaccount_key: v.string() })),
    sValidator('json', ModifySubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/transfer-number',
    sValidator('param', v.object({ api_key: v.string() })),
    sValidator('json', TransferNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
