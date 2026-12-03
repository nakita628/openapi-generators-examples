import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ListPermissionSetsRequestSchema,
  ListPermissionSetsResponseSchema,
  MaxResultsSchema,
  PermissionSetArnSchema,
  PermissionSetListSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListpermissionsetsModel } from './model'

export const xAmzTargetSwbexternalserviceListpermissionsets = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListPermissionSetsRequest: ListPermissionSetsRequestSchema,
    ListPermissionSetsResponse: ListPermissionSetsResponseSchema,
    MaxResults: MaxResultsSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PermissionSetList: PermissionSetListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SWBExternalService.ListPermissionSets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSwbexternalserviceListpermissionsetsModel.ListPermissionSetsQuery,
    headers: XAmzTargetSwbexternalserviceListpermissionsetsModel.ListPermissionSetsHeaders,
    body: 'ListPermissionSetsRequest',
    response: {
      200: 'ListPermissionSetsResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Lists the <a>PermissionSet</a>s in an IAM Identity Center instance.',
      operationId: 'ListPermissionSets',
    },
  })
