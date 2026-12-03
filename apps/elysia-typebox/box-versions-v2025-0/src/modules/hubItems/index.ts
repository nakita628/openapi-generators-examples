import { Elysia } from 'elysia'
import { ClientErrorSchema, HubItemSchema, HubItemsSchema } from '../../components/schemas'
import { HubItemsModel } from './model'

export const hubItems = new Elysia()
  .model({ ClientError: ClientErrorSchema, HubItem: HubItemSchema, HubItems: HubItemsSchema })
  .get('/hub_items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: HubItemsModel.getHubItemsV20250Query,
    headers: HubItemsModel.getHubItemsV20250Headers,
    response: { 200: 'HubItems', 401: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Hub Items'],
      summary: 'Get Box Hub items',
      description: 'Retrieves all items associated with a Box Hub.',
      operationId: 'get_hub_items_v2025.0',
    },
  })
