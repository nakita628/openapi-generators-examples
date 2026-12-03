import { Elysia } from 'elysia'
import {
  AmountSchema,
  CapitalBalanceSchema,
  CapitalGrantAccountSchema,
  GrantLimitSchema,
  InvalidFieldSchema,
  JSONObjectSchema,
  RestServiceErrorSchema,
} from '../../components/schemas'
import { GrantaccountsModel } from './model'

export const grantaccounts = new Elysia()
  .model({
    Amount: AmountSchema,
    CapitalBalance: CapitalBalanceSchema,
    CapitalGrantAccount: CapitalGrantAccountSchema,
    GrantLimit: GrantLimitSchema,
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    RestServiceError: RestServiceErrorSchema,
  })
  .get('/grantAccounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GrantaccountsModel.getGrantAccountsIdParams,
    response: {
      200: 'CapitalGrantAccount',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Grant accounts'],
      summary: 'Get a grant account',
      description:
        'Returns the details of the [grant account](https://docs.adyen.com/platforms/capital#grant-account).',
      operationId: 'get-grantAccounts-id',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
