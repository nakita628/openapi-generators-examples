import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionAddtagstoresourceModel } from './model'

export const actionAddtagstoresource = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=AddTagsToResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddtagstoresourceModel.GET_AddTagsToResourceQuery,
    headers: ActionAddtagstoresourceModel.GET_AddTagsToResourceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a <code>Condition</code> statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB.',
      operationId: 'GET_AddTagsToResource',
    },
  })
  .post('/#Action=AddTagsToResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddtagstoresourceModel.POST_AddTagsToResourceQuery,
    headers: ActionAddtagstoresourceModel.POST_AddTagsToResourceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a <code>Condition</code> statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB.',
      operationId: 'POST_AddTagsToResource',
    },
  })
