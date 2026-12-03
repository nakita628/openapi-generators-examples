import { Elysia, t } from 'elysia'
import { ErrorMessageSchema, ItemTypeSchema } from '../../components/schemas'
import { ItemTypesModel } from './model'

export const itemTypes = new Elysia()
  .model({ ErrorMessage: ErrorMessageSchema, ItemType: ItemTypeSchema })
  .get('/item_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemTypesModel.item_types_listQuery,
    response: {
      200: ItemTypesModel.item_types_listResponse200,
      400: t.Void(),
      403: 'ErrorMessage',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['other'],
      summary: 'Item Types',
      description:
        'Returns the list of Item Types of the requested group. If no user is authenticated, returns the item types available for Figshare.',
      operationId: 'item_types_list',
      security: [{ OAuth2: ['all'] }],
    },
  })
