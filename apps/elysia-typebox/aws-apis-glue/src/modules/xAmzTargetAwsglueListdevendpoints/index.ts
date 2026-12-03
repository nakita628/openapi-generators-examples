import { Elysia } from 'elysia'
import {
  DevEndpointNameListSchema,
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListDevEndpointsRequestSchema,
  ListDevEndpointsResponseSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  TagValueSchema,
  TagsMapSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListdevendpointsModel } from './model'

export const xAmzTargetAwsglueListdevendpoints = new Elysia()
  .model({
    DevEndpointNameList: DevEndpointNameListSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListDevEndpointsRequest: ListDevEndpointsRequestSchema,
    ListDevEndpointsResponse: ListDevEndpointsResponseSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListDevEndpoints', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListdevendpointsModel.ListDevEndpointsQuery,
    headers: XAmzTargetAwsglueListdevendpointsModel.ListDevEndpointsHeaders,
    body: 'ListDevEndpointsRequest',
    response: {
      200: 'ListDevEndpointsResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the names of all <code>DevEndpoint</code> resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>',
      operationId: 'ListDevEndpoints',
    },
  })
