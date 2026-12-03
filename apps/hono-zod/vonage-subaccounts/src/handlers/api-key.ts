import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ModifySubaccountRequestSchema,
  NewSubaccountRequestSchema,
  TransferBalanceOrCreditRequestSchema,
  TransferNumberRequestSchema,
} from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/:api_key/balance-transfers',
    sValidator('param', z.object({ api_key: z.string() })),
    sValidator(
      'query',
      z.object({
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        subaccount: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/balance-transfers',
    sValidator('param', z.object({ api_key: z.string() })),
    sValidator('json', TransferBalanceOrCreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/credit-transfers',
    sValidator('param', z.object({ api_key: z.string() })),
    sValidator(
      'query',
      z.object({
        start_date: z.string(),
        end_date: z.string().exactOptional(),
        subaccount: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/credit-transfers',
    sValidator('param', z.object({ api_key: z.string() })),
    sValidator('json', TransferBalanceOrCreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:api_key/subaccounts', sValidator('param', z.object({ api_key: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:api_key/subaccounts',
    sValidator('param', z.object({ api_key: z.string() })),
    sValidator('json', NewSubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts/:subaccount_key',
    sValidator('param', z.object({ api_key: z.string(), subaccount_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:api_key/subaccounts/:subaccount_key',
    sValidator('param', z.object({ api_key: z.string(), subaccount_key: z.string() })),
    sValidator('json', ModifySubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/transfer-number',
    sValidator('param', z.object({ api_key: z.string() })),
    sValidator('json', TransferNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
