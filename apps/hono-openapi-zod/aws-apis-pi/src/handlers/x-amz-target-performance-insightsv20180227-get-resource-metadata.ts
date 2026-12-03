import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PerformanceInsightsv20180227.GetResourceMetadata'),
    }),
  ),
  validator('json', GetResourceMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
