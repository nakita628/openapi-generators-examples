import { Elysia, t } from 'elysia'
import { BusinessCurrentAccountsModel } from './model'

export const businessCurrentAccounts = new Elysia()
  .get('/business-current-accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BusinessCurrentAccountsModel.getBusinessCurrentAccountsHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      408: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
      default: t.Void(),
    },
    detail: {
      tags: ['BCA'],
      description: 'Gets a list of all `Branch Current Account` objects.',
      operationId: 'getBusinessCurrentAccounts',
    },
  })
  .head('/business-current-accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BusinessCurrentAccountsModel.headBusinessCurrentAccountsHeaders,
    response: { default: t.Void() },
    detail: {
      tags: ['BCA'],
      description: 'Gets header information on the current set of `Business Current Account` data',
      operationId: 'headBusinessCurrentAccounts',
    },
  })
