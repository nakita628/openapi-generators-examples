import { Elysia, t } from 'elysia'
import { ActionRemovetagsModel } from './model'

export const actionRemovetags = new Elysia()
  .get('/#Action=RemoveTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovetagsModel.GET_RemoveTagsQuery,
    headers: ActionRemovetagsModel.GET_RemoveTagsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      operationId: 'GET_RemoveTags',
    },
  })
  .post('/#Action=RemoveTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovetagsModel.POST_RemoveTagsQuery,
    headers: ActionRemovetagsModel.POST_RemoveTagsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      operationId: 'POST_RemoveTags',
    },
  })
