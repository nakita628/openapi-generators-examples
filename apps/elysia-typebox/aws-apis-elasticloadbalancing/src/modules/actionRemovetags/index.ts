import { Elysia, t } from 'elysia'
import { TagKeySchema, TagKeyOnlySchema } from '../../components/schemas'
import { ActionRemovetagsModel } from './model'

export const actionRemovetags = new Elysia()
  .model({ TagKey: TagKeySchema, TagKeyOnly: TagKeyOnlySchema })
  .get('/#Action=RemoveTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovetagsModel.GET_RemoveTagsQuery,
    headers: ActionRemovetagsModel.GET_RemoveTagsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Removes one or more tags from the specified load balancer.',
      operationId: 'GET_RemoveTags',
    },
  })
  .post('/#Action=RemoveTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovetagsModel.POST_RemoveTagsQuery,
    headers: ActionRemovetagsModel.POST_RemoveTagsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Removes one or more tags from the specified load balancer.',
      operationId: 'POST_RemoveTags',
    },
  })
