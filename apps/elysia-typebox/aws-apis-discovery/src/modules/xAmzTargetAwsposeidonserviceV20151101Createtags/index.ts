import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  ConfigurationIdSchema,
  ConfigurationIdListSchema,
  CreateTagsRequestSchema,
  CreateTagsResponseSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerInternalErrorExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagSetSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101CreatetagsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Createtags = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    ConfigurationId: ConfigurationIdSchema,
    ConfigurationIdList: ConfigurationIdListSchema,
    CreateTagsRequest: CreateTagsRequestSchema,
    CreateTagsResponse: CreateTagsResponseSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagSet: TagSetSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsposeidonserviceV20151101CreatetagsModel.CreateTagsHeaders,
    body: 'CreateTagsRequest',
    response: {
      200: 'CreateTagsResponse',
      480: 'AuthorizationErrorException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterException',
      483: 'InvalidParameterValueException',
      484: 'ServerInternalErrorException',
      485: 'HomeRegionNotSetException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates one or more tags for configuration items. Tags are metadata that help you categorize IT assets. This API accepts a list of multiple configuration items.</p> <important> <p>Do not store sensitive information (like personal data) in tags.</p> </important>',
      operationId: 'CreateTags',
    },
  })
