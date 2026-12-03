import { Elysia } from 'elysia'
import {
  AddTagsInputSchema,
  AddTagsOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceIdSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceAddtagsModel } from './model'

export const xAmzTargetElasticmapreduceAddtags = new Elysia()
  .model({
    AddTagsInput: AddTagsInputSchema,
    AddTagsOutput: AddTagsOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceId: ResourceIdSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.AddTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceAddtagsModel.AddTagsHeaders,
    body: 'AddTagsInput',
    response: {
      200: 'AddTagsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Adds tags to an Amazon EMR resource, such as a cluster or an Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
      operationId: 'AddTags',
    },
  })
