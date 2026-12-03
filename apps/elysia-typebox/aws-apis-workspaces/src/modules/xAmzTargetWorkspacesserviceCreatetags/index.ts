import { Elysia } from 'elysia'
import {
  CreateTagsRequestSchema,
  CreateTagsResultSchema,
  InvalidParameterValuesExceptionSchema,
  NonEmptyStringSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceCreatetagsModel } from './model'

export const xAmzTargetWorkspacesserviceCreatetags = new Elysia()
  .model({
    CreateTagsRequest: CreateTagsRequestSchema,
    CreateTagsResult: CreateTagsResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.CreateTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceCreatetagsModel.CreateTagsHeaders,
    body: 'CreateTagsRequest',
    response: {
      200: 'CreateTagsResult',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValuesException',
      482: 'ResourceLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Creates the specified tags for the specified WorkSpaces resource.',
      operationId: 'CreateTags',
    },
  })
