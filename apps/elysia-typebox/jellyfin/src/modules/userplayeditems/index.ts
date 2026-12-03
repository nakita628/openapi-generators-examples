import { Elysia, t } from 'elysia'
import { ProblemDetailsSchema, UserItemDataDtoSchema } from '../../components/schemas'
import { UserplayeditemsModel } from './model'

export const userplayeditems = new Elysia()
  .model({ ProblemDetails: ProblemDetailsSchema, UserItemDataDto: UserItemDataDtoSchema })
  .post('/UserPlayedItems/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserplayeditemsModel.MarkPlayedItemParams,
    query: UserplayeditemsModel.MarkPlayedItemQuery,
    response: {
      200: 'UserItemDataDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['UserData'],
      summary: 'Marks an item as played for user.',
      operationId: 'MarkPlayedItem',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .delete('/UserPlayedItems/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserplayeditemsModel.MarkUnplayedItemParams,
    query: UserplayeditemsModel.MarkUnplayedItemQuery,
    response: {
      200: 'UserItemDataDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['UserData'],
      summary: 'Marks an item as unplayed for user.',
      operationId: 'MarkUnplayedItem',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
