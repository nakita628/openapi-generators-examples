import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DateSchema,
  DescribePermissionSetRequestSchema,
  DescribePermissionSetResponseSchema,
  DurationSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  PermissionSetSchema,
  PermissionSetArnSchema,
  PermissionSetDescriptionSchema,
  PermissionSetNameSchema,
  RelayStateSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceDescribepermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceDescribepermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Date: DateSchema,
    DescribePermissionSetRequest: DescribePermissionSetRequestSchema,
    DescribePermissionSetResponse: DescribePermissionSetResponseSchema,
    Duration: DurationSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    PermissionSet: PermissionSetSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PermissionSetDescription: PermissionSetDescriptionSchema,
    PermissionSetName: PermissionSetNameSchema,
    RelayState: RelayStateSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SWBExternalService.DescribePermissionSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSwbexternalserviceDescribepermissionsetModel.DescribePermissionSetHeaders,
    body: 'DescribePermissionSetRequest',
    response: {
      200: 'DescribePermissionSetResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Gets the details of the permission set.',
      operationId: 'DescribePermissionSet',
    },
  })
