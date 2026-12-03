import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  GetSnapshotsResponseSchema,
  GetSnapshotsRequestSchema,
  InvalidRequestExceptionSchema,
} from '../components'

export const xAmzTargetAwsKendraFrontendServiceGetSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.GetSnapshots',
  describeRoute({
    operationId: 'GetSnapshots',
    description:
      'Retrieves search metrics data. The data provides a snapshot of how your users interact with your search application and how effective the application is.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSnapshotsResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AWSKendraFrontendService.GetSnapshots'),
    }),
  ),
  validator('json', GetSnapshotsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
