import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  GetTagsRequestSchema,
  GetTagsResponseSchema,
  GlueResourceArnSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGettagsModel } from './model'

export const xAmzTargetAwsglueGettags = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetTagsRequest: GetTagsRequestSchema,
    GetTagsResponse: GetTagsResponseSchema,
    GlueResourceArn: GlueResourceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGettagsModel.GetTagsHeaders,
    body: 'GetTagsRequest',
    response: {
      200: 'GetTagsResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list of tags associated with a resource.',
      operationId: 'GetTags',
    },
  })
