import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('AWSKendraFrontendService.GetSnapshots'),
    }),
  ),
  validator('json', GetSnapshotsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
