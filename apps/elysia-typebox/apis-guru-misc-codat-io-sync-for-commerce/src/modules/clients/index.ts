import { Elysia } from 'elysia'
import { VisibleAccountsSchema } from '../../components/schemas'
import { ClientsModel } from './model'

export const clients = new Elysia()
  .model({ VisibleAccounts: VisibleAccountsSchema })
  .get('/clients/:clientId/config/ui/accounts/platform/:platformKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getVisibleAccountsParams,
    response: { 200: 'VisibleAccounts' },
    detail: {
      tags: ['Sync flow preferences'],
      summary: 'List visible accounts',
      description: 'Enable retrieval for accounts which are visible on sync flow.',
      operationId: 'get-visible-accounts',
    },
  })
