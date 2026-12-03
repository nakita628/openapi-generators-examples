import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidArgumentExceptionSchema,
  InternalServiceErrorSchema,
  NotAuthorizedExceptionSchema,
  GetResourceMetadataResponseSchema,
  GetResourceMetadataRequestSchema,
} from '../components'

export const xAmzTargetPerformanceInsightsv20180227GetResourceMetadataHandler = new Hono().post(
  '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata',
  describeRoute({
    operationId: 'GetResourceMetadata',
    description:
      'Retrieve the metadata for different features. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetResourceMetadataResponseSchema) } },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceError',
        content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
      },
      '482': {
        description: 'NotAuthorizedException',
        content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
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
      'x-amz-target': "'PerformanceInsightsv20180227.GetResourceMetadata'",
    }),
  ),
  validator('json', GetResourceMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
