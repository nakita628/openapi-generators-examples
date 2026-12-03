import { Elysia } from 'elysia'
import {
  AmountSchema,
  BalanceSchema,
  DefaultErrorResponseEntitySchema,
  GrantAccountSchema,
  GrantLimitSchema,
  InvalidFieldSchema,
} from '../../components/schemas'
import { GrantaccountsModel } from './model'

export const grantaccounts = new Elysia()
  .model({
    Amount: AmountSchema,
    Balance: BalanceSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    GrantAccount: GrantAccountSchema,
    GrantLimit: GrantLimitSchema,
    InvalidField: InvalidFieldSchema,
  })
  .get('/grantAccounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GrantaccountsModel.getGrantAccountsIdParams,
    response: {
      200: 'GrantAccount',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Grant accounts'],
      summary: 'Get the information of your grant account',
      description:
        'Returns the details of the specified grant account. This account tracks existing grants in your marketplace or platform.',
      operationId: 'get-grantAccounts-id',
    },
  })
