import { Elysia } from 'elysia'
import {
  BookingOptionsSchema,
  BooleanSchema,
  DescribeResourceRequestSchema,
  DescribeResourceResponseSchema,
  EmailAddressSchema,
  EntityNotFoundExceptionSchema,
  EntityStateSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDescriberesourceModel } from './model'

export const xAmzTargetWorkmailserviceDescriberesource = new Elysia()
  .model({
    BookingOptions: BookingOptionsSchema,
    Boolean: BooleanSchema,
    DescribeResourceRequest: DescribeResourceRequestSchema,
    DescribeResourceResponse: DescribeResourceResponseSchema,
    EmailAddress: EmailAddressSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityState: EntityStateSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DescribeResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDescriberesourceModel.DescribeResourceHeaders,
    body: 'DescribeResourceRequest',
    response: {
      200: 'DescribeResourceResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidParameterException',
      482: 'OrganizationNotFoundException',
      483: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Returns the data available for the resource.',
      operationId: 'DescribeResource',
    },
  })
