import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  InvalidInputExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  DescribeCreateAccountStatusResponseSchema,
  DescribeCreateAccountStatusRequestSchema,
  CreateAccountStatusNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128DescribeCreateAccountStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus',
    describeRoute({
      operationId: 'DescribeCreateAccountStatus',
      description:
        "<p>Retrieves the current status of an asynchronous request to create an account.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeCreateAccountStatusResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'AWSOrganizationsNotInUseException',
          content: {
            'application/json': { schema: resolver(AWSOrganizationsNotInUseExceptionSchema) },
          },
        },
        '482': {
          description: 'CreateAccountStatusNotFoundException',
          content: {
            'application/json': { schema: resolver(CreateAccountStatusNotFoundExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '484': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '486': {
          description: 'UnsupportedAPIEndpointException',
          content: {
            'application/json': { schema: resolver(UnsupportedAPIEndpointExceptionSchema) },
          },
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
        'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribeCreateAccountStatus'),
      }),
    ),
    validator('json', DescribeCreateAccountStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
