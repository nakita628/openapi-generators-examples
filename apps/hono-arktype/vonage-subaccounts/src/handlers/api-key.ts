import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ModifySubaccountRequestSchema,
  NewSubaccountRequestSchema,
  TransferBalanceOrCreditRequestSchema,
  TransferNumberRequestSchema,
} from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/:api_key/balance-transfers',
    sValidator('param', type({ api_key: 'string' })),
    sValidator(
      'query',
      type({ start_date: 'string', 'end_date?': 'string', 'subaccount?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/balance-transfers',
    sValidator('param', type({ api_key: 'string' })),
    sValidator('json', TransferBalanceOrCreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/credit-transfers',
    sValidator('param', type({ api_key: 'string' })),
    sValidator(
      'query',
      type({ start_date: 'string', 'end_date?': 'string', 'subaccount?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/credit-transfers',
    sValidator('param', type({ api_key: 'string' })),
    sValidator('json', TransferBalanceOrCreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:api_key/subaccounts', sValidator('param', type({ api_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:api_key/subaccounts',
    sValidator('param', type({ api_key: 'string' })),
    sValidator('json', NewSubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts/:subaccount_key',
    sValidator('param', type({ api_key: 'string', subaccount_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:api_key/subaccounts/:subaccount_key',
    sValidator('param', type({ api_key: 'string', subaccount_key: 'string' })),
    sValidator('json', ModifySubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/transfer-number',
    sValidator('param', type({ api_key: 'string' })),
    sValidator('json', TransferNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
