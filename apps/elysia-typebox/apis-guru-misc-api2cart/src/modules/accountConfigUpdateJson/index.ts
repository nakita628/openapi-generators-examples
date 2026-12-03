import { Elysia } from 'elysia'
import { AccountConfigUpdateJsonModel } from './model'

export const accountConfigUpdateJson = new Elysia().put(
  '/account.config.update.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: AccountConfigUpdateJsonModel.AccountConfigUpdateQuery,
    response: { 200: AccountConfigUpdateJsonModel.AccountConfigUpdateResponse200 },
    detail: {
      tags: ['account'],
      description: 'Update configs in the API2Cart database.',
      operationId: 'AccountConfigUpdate',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
