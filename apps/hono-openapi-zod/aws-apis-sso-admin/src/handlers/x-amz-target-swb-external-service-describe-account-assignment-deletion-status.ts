import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  DescribeAccountAssignmentDeletionStatusResponseSchema,
  DescribeAccountAssignmentDeletionStatusRequestSchema,
} from '../components'

export const xAmzTargetSwbExternalServiceDescribeAccountAssignmentDeletionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus',
    describeRoute({
      operationId: 'DescribeAccountAssignmentDeletionStatus',
      description: 'Describes the status of the assignment deletion request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeAccountAssignmentDeletionStatusResponseSchema),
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('SWBExternalService.DescribeAccountAssignmentDeletionStatus'),
      }),
    ),
    validator('json', DescribeAccountAssignmentDeletionStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
