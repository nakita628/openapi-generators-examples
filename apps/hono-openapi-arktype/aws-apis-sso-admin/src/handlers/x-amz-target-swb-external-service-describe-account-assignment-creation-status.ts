import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  DescribeAccountAssignmentCreationStatusResponseSchema,
  DescribeAccountAssignmentCreationStatusRequestSchema,
} from '../components'

export const xAmzTargetSwbExternalServiceDescribeAccountAssignmentCreationStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus',
    describeRoute({
      operationId: 'DescribeAccountAssignmentCreationStatus',
      description: 'Describes the status of the assignment creation request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeAccountAssignmentCreationStatusResponseSchema),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SWBExternalService.DescribeAccountAssignmentCreationStatus'",
      }),
    ),
    validator('json', DescribeAccountAssignmentCreationStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
