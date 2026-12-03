import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CurrencySchema } from '../components'

export const sandboxHandler = new Hono()
  .post(
    '/sandbox/transactions/:id/:action',
    sValidator(
      'param',
      type({
        id: 'string.uuid',
        action: type("'complete' | 'revert' | 'decline' | 'fail'").describe(
          'Indicates the transaction state update. Possible values:\n- `complete` - Transaction is successfully processed.\n- `revert` - Transaction is reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `decline` - Transaction is declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `fail` - Transaction fails during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/topup',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        account_id: type('string.uuid').describe('The ID of the account that you want to top up.'),
        amount: type('number <= 10000').describe(
          'The amount with which you want to top up the account.',
        ),
        currency: CurrencySchema.describe('The currency of the account that you want to top up.'),
        'reference?': type('string').describe('A short description for your top up.'),
        'state?': type("'pending' | 'completed' | 'reverted' | 'failed'").describe(
          'The state to which you want to set the top-up transaction.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
