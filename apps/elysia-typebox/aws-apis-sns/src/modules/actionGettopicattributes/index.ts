import { Elysia, t } from 'elysia'
import { ActionGettopicattributesModel } from './model'

export const actionGettopicattributes = new Elysia()
  .get('/#Action=GetTopicAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGettopicattributesModel.GET_GetTopicAttributesQuery,
    headers: ActionGettopicattributesModel.GET_GetTopicAttributesHeaders,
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
        'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
      operationId: 'GET_GetTopicAttributes',
    },
  })
  .post('/#Action=GetTopicAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGettopicattributesModel.POST_GetTopicAttributesQuery,
    headers: ActionGettopicattributesModel.POST_GetTopicAttributesHeaders,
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
        'Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user.',
      operationId: 'POST_GetTopicAttributes',
    },
  })
