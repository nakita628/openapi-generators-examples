import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionAddtagstoresourceModel } from './model'

export const actionAddtagstoresource = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=AddTagsToResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddtagstoresourceModel.GET_AddTagsToResourceQuery,
    headers: ActionAddtagstoresourceModel.GET_AddTagsToResourceHeaders,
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
        '<p>Adds metadata tags to an Amazon RDS resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon RDS resources, or used in a Condition statement in an IAM policy for Amazon RDS.</p> <p>For an overview on tagging Amazon RDS resources, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a>.</p>',
      operationId: 'GET_AddTagsToResource',
    },
  })
  .post('/#Action=AddTagsToResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddtagstoresourceModel.POST_AddTagsToResourceQuery,
    headers: ActionAddtagstoresourceModel.POST_AddTagsToResourceHeaders,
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
        '<p>Adds metadata tags to an Amazon RDS resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon RDS resources, or used in a Condition statement in an IAM policy for Amazon RDS.</p> <p>For an overview on tagging Amazon RDS resources, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a>.</p>',
      operationId: 'POST_AddTagsToResource',
    },
  })
