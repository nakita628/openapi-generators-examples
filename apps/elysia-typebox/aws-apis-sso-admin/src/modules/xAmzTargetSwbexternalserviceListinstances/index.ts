import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  IdSchema,
  InstanceArnSchema,
  InstanceListSchema,
  InstanceMetadataSchema,
  InternalServerExceptionSchema,
  ListInstancesRequestSchema,
  ListInstancesResponseSchema,
  MaxResultsSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListinstancesModel } from './model'

export const xAmzTargetSwbexternalserviceListinstances = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Id: IdSchema,
    InstanceArn: InstanceArnSchema,
    InstanceList: InstanceListSchema,
    InstanceMetadata: InstanceMetadataSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListInstancesRequest: ListInstancesRequestSchema,
    ListInstancesResponse: ListInstancesResponseSchema,
    MaxResults: MaxResultsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SWBExternalService.ListInstances', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSwbexternalserviceListinstancesModel.ListInstancesQuery,
    headers: XAmzTargetSwbexternalserviceListinstancesModel.ListInstancesHeaders,
    body: 'ListInstancesRequest',
    response: {
      200: 'ListInstancesResponse',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Lists the IAM Identity Center instances that the caller has access to.',
      operationId: 'ListInstances',
    },
  })
