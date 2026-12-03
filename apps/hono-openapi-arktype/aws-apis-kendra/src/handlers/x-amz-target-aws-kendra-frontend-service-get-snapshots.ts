import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSKendraFrontendService.GetSnapshots'",
    }),
  ),
  validator('json', GetSnapshotsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
