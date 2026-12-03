import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  HubSchema,
  HubBaseSchema,
  HubsSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { EnterpriseHubsModel } from './model'

export const enterpriseHubs = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Hub: HubSchema,
    HubBase: HubBaseSchema,
    Hubs: HubsSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/enterprise_hubs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EnterpriseHubsModel.getEnterpriseHubsV20250Query,
    headers: EnterpriseHubsModel.getEnterpriseHubsV20250Headers,
    response: { 200: 'Hubs', default: 'ClientError' },
    detail: {
      tags: ['Box Hubs'],
      summary: 'List all Box Hubs for requesting enterprise',
      description:
        'Retrieves all Box Hubs for a given enterprise.\n\nAdmins or Hub Co-admins of an enterprise\nwith GCM scope can make this call.',
      operationId: 'get_enterprise_hubs_v2025.0',
    },
  })
