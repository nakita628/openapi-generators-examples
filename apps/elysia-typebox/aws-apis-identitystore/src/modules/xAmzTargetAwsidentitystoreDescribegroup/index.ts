import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescribeGroupRequestSchema,
  DescribeGroupResponseSchema,
  ExternalIdSchema,
  ExternalIdIdentifierSchema,
  ExternalIdIssuerSchema,
  ExternalIdsSchema,
  GroupDisplayNameSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  SensitiveStringTypeSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreDescribegroupModel } from './model'

export const xAmzTargetAwsidentitystoreDescribegroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeGroupRequest: DescribeGroupRequestSchema,
    DescribeGroupResponse: DescribeGroupResponseSchema,
    ExternalId: ExternalIdSchema,
    ExternalIdIdentifier: ExternalIdIdentifierSchema,
    ExternalIdIssuer: ExternalIdIssuerSchema,
    ExternalIds: ExternalIdsSchema,
    GroupDisplayName: GroupDisplayNameSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SensitiveStringType: SensitiveStringTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.DescribeGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreDescribegroupModel.DescribeGroupHeaders,
    body: 'DescribeGroupRequest',
    response: {
      200: 'DescribeGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the group metadata and attributes from <code>GroupId</code> in an identity store.',
      operationId: 'DescribeGroup',
    },
  })
