import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  DescribeOrganizationRequestSchema,
  DescribeOrganizationResponseSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNameSchema,
  OrganizationNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDescribeorganizationModel } from './model'

export const xAmzTargetWorkmailserviceDescribeorganization = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    DescribeOrganizationRequest: DescribeOrganizationRequestSchema,
    DescribeOrganizationResponse: DescribeOrganizationResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationName: OrganizationNameSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DescribeOrganization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDescribeorganizationModel.DescribeOrganizationHeaders,
    body: 'DescribeOrganizationRequest',
    response: {
      200: 'DescribeOrganizationResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Provides more information regarding a given organization based on its identifier.',
      operationId: 'DescribeOrganization',
    },
  })
