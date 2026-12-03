import { Elysia } from 'elysia'
import { AppItemSchema, ClientErrorSchema } from '../../components/schemas'
import { SharedItemsAppItemsModel } from './model'

export const sharedItemsAppItems = new Elysia()
  .model({ AppItem: AppItemSchema, ClientError: ClientErrorSchema })
  .get('/shared_items#app_items', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SharedItemsAppItemsModel.getSharedItemsAppItemsHeaders,
    response: { 200: 'AppItem', default: 'ClientError' },
    detail: {
      tags: ['Shared links (App Items)'],
      summary: 'Find app item for shared link',
      description:
        'Returns the app item represented by a shared link.\n\nThe link can originate from the current enterprise or another.',
      operationId: 'get_shared_items#app_items',
    },
  })
