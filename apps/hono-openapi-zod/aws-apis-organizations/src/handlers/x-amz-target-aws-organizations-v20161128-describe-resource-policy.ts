import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConstraintViolationExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  ResourcePolicyNotFoundExceptionSchema,
  DescribeResourcePolicyResponseSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128DescribeResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy',
  describeRoute({
    operationId: 'DescribeResourcePolicy',
    description:
      "<p>Retrieves information about a resource policy.</p> <p>You can only call this operation from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeResourcePolicyResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '482': {
        description: 'UnsupportedAPIEndpointException',
        content: {
          'application/json': { schema: resolver(UnsupportedAPIEndpointExceptionSchema) },
        },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '484': {
        description: 'AWSOrganizationsNotInUseException',
        content: {
          'application/json': { schema: resolver(AWSOrganizationsNotInUseExceptionSchema) },
        },
      },
      '485': {
        description: 'ResourcePolicyNotFoundException',
        content: {
          'application/json': { schema: resolver(ResourcePolicyNotFoundExceptionSchema) },
        },
      },
      '486': {
        description: 'ConstraintViolationException',
        content: { 'application/json': { schema: resolver(ConstraintViolationExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribeResourcePolicy'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
