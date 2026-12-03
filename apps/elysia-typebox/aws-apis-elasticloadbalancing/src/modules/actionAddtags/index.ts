import { Elysia, t } from 'elysia'
import { TagSchema, TagKeySchema, TagValueSchema } from '../../components/schemas'
import { ActionAddtagsModel } from './model'

export const actionAddtags = new Elysia()
  .model({ Tag: TagSchema, TagKey: TagKeySchema, TagValue: TagValueSchema })
  .get('/#Action=AddTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddtagsModel.GET_AddTagsQuery,
    headers: ActionAddtagsModel.GET_AddTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified tags to the specified load balancer. Each load balancer can have a maximum of 10 tags.</p> <p>Each tag consists of a key and an optional value. If a tag with the same key is already associated with the load balancer, <code>AddTags</code> updates its value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_AddTags',
    },
  })
  .post('/#Action=AddTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddtagsModel.POST_AddTagsQuery,
    headers: ActionAddtagsModel.POST_AddTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified tags to the specified load balancer. Each load balancer can have a maximum of 10 tags.</p> <p>Each tag consists of a key and an optional value. If a tag with the same key is already associated with the load balancer, <code>AddTags</code> updates its value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_AddTags',
    },
  })
