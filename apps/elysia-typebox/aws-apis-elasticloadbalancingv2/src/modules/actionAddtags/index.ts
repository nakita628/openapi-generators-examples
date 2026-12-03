import { Elysia, t } from 'elysia'
import { TagSchema, TagKeySchema, TagValueSchema } from '../../components/schemas'
import { ActionAddtagsModel } from './model'

export const actionAddtags = new Elysia()
  .model({ Tag: TagSchema, TagKey: TagKeySchema, TagValue: TagValueSchema })
  .get('/#Action=AddTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddtagsModel.GET_AddTagsQuery,
    headers: ActionAddtagsModel.GET_AddTagsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>',
      operationId: 'GET_AddTags',
    },
  })
  .post('/#Action=AddTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddtagsModel.POST_AddTagsQuery,
    headers: ActionAddtagsModel.POST_AddTagsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>',
      operationId: 'POST_AddTags',
    },
  })
