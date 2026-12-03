import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ListAccountAssignmentDeletionStatusResponseSchema,
  ListAccountAssignmentDeletionStatusRequestSchema,
} from '../components'

export const xAmzTargetSwbExternalServiceListAccountAssignmentDeletionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus',
    describeRoute({
      operationId: 'ListAccountAssignmentDeletionStatus',
      description:
        'Lists the status of the AWS account assignment deletion requests for a specified IAM Identity Center instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListAccountAssignmentDeletionStatusResponseSchema),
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
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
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
        'x-amz-target': z.literal('SWBExternalService.ListAccountAssignmentDeletionStatus'),
      }),
    ),
    validator('json', ListAccountAssignmentDeletionStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
