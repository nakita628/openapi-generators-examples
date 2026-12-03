import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  ConfigurationIdSchema,
  ConfigurationIdListSchema,
  DeleteTagsRequestSchema,
  DeleteTagsResponseSchema,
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
import { XAmzTargetAwsposeidonserviceV20151101DeletetagsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Deletetags = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    ConfigurationId: ConfigurationIdSchema,
    ConfigurationIdList: ConfigurationIdListSchema,
    DeleteTagsRequest: DeleteTagsRequestSchema,
    DeleteTagsResponse: DeleteTagsResponseSchema,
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
  .post('/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsposeidonserviceV20151101DeletetagsModel.DeleteTagsHeaders,
    body: 'DeleteTagsRequest',
    response: {
      200: 'DeleteTagsResponse',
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
        'Deletes the association between configuration items and one or more tags. This API accepts a list of multiple configuration items.',
      operationId: 'DeleteTags',
    },
  })
