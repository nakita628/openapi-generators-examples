import { Elysia } from 'elysia'
import {
  DescribeGroupRequestSchema,
  DescribeGroupResponseSchema,
  EmailAddressSchema,
  EntityNotFoundExceptionSchema,
  EntityStateSchema,
  GroupNameSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  TimestampSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDescribegroupModel } from './model'

export const xAmzTargetWorkmailserviceDescribegroup = new Elysia()
  .model({
    DescribeGroupRequest: DescribeGroupRequestSchema,
    DescribeGroupResponse: DescribeGroupResponseSchema,
    EmailAddress: EmailAddressSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityState: EntityStateSchema,
    GroupName: GroupNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Timestamp: TimestampSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DescribeGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDescribegroupModel.DescribeGroupHeaders,
    body: 'DescribeGroupRequest',
    response: {
      200: 'DescribeGroupResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidParameterException',
      482: 'OrganizationNotFoundException',
      483: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Returns the data available for the group.',
      operationId: 'DescribeGroup',
    },
  })
