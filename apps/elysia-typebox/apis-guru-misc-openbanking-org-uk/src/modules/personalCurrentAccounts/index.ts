import { Elysia, t } from 'elysia'
import { PersonalCurrentAccountsModel } from './model'

export const personalCurrentAccounts = new Elysia()
  .get('/personal-current-accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PersonalCurrentAccountsModel.getPersonalCurrentAccountsHeaders,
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
      tags: ['PCA'],
      description: 'Gets a list of all `Personal Current Account` objects.',
      operationId: 'getPersonalCurrentAccounts',
    },
  })
  .head('/personal-current-accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PersonalCurrentAccountsModel.headPersonalCurrentAccountsHeaders,
    response: { default: t.Void() },
    detail: {
      tags: ['PCA'],
      description: 'Gets header information on the current set of `Personal Current Account` data',
      operationId: 'headPersonalCurrentAccounts',
    },
  })
