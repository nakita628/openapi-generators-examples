import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  RemoveTagsInputSchema,
  RemoveTagsOutputSchema,
  ResourceIdSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceRemovetagsModel } from './model'

export const xAmzTargetElasticmapreduceRemovetags = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    RemoveTagsInput: RemoveTagsInputSchema,
    RemoveTagsOutput: RemoveTagsOutputSchema,
    ResourceId: ResourceIdSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.RemoveTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceRemovetagsModel.RemoveTagsHeaders,
    body: 'RemoveTagsInput',
    response: {
      200: 'RemoveTagsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes tags from an Amazon EMR resource, such as a cluster or Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. </p> <p>The following example removes the stack tag with value Prod from a cluster:</p>',
      operationId: 'RemoveTags',
    },
  })
