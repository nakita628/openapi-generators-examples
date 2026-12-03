import { Elysia } from 'elysia'
import {
  DescribeUserRequestSchema,
  DescribeUserResponseSchema,
  EmailAddressSchema,
  EntityNotFoundExceptionSchema,
  EntityStateSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  StringSchema,
  TimestampSchema,
  UserNameSchema,
  UserRoleSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDescribeuserModel } from './model'

export const xAmzTargetWorkmailserviceDescribeuser = new Elysia()
  .model({
    DescribeUserRequest: DescribeUserRequestSchema,
    DescribeUserResponse: DescribeUserResponseSchema,
    EmailAddress: EmailAddressSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityState: EntityStateSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UserName: UserNameSchema,
    UserRole: UserRoleSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DescribeUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDescribeuserModel.DescribeUserHeaders,
    body: 'DescribeUserRequest',
    response: {
      200: 'DescribeUserResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidParameterException',
      482: 'OrganizationNotFoundException',
      483: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Provides information regarding the user.',
      operationId: 'DescribeUser',
    },
  })
