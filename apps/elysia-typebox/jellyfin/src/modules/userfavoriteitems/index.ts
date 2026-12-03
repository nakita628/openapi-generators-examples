import { Elysia, t } from 'elysia'
import { UserItemDataDtoSchema } from '../../components/schemas'
import { UserfavoriteitemsModel } from './model'

export const userfavoriteitems = new Elysia()
  .model({ UserItemDataDto: UserItemDataDtoSchema })
  .post('/UserFavoriteItems/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserfavoriteitemsModel.MarkFavoriteItemParams,
    query: UserfavoriteitemsModel.MarkFavoriteItemQuery,
    response: { 200: 'UserItemDataDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['UserData'],
      summary: 'Marks an item as a favorite.',
      operationId: 'MarkFavoriteItem',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .delete('/UserFavoriteItems/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserfavoriteitemsModel.UnmarkFavoriteItemParams,
    query: UserfavoriteitemsModel.UnmarkFavoriteItemQuery,
    response: { 200: 'UserItemDataDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['UserData'],
      summary: 'Unmarks item as a favorite.',
      operationId: 'UnmarkFavoriteItem',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
