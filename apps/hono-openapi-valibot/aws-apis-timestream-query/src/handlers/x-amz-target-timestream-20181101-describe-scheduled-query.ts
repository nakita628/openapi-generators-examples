import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  InvalidEndpointExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeScheduledQueryResponseSchema,
  DescribeScheduledQueryRequestSchema,
} from '../components'

export const xAmzTargetTimestream20181101DescribeScheduledQueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery',
  describeRoute({
    operationId: 'DescribeScheduledQuery',
    description: 'Provides detailed information about a scheduled query.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeScheduledQueryResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '485': {
        description: 'InvalidEndpointException',
        content: { 'application/json': { schema: resolver(InvalidEndpointExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Timestream_20181101.DescribeScheduledQuery'),
    }),
  ),
  validator('json', DescribeScheduledQueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
