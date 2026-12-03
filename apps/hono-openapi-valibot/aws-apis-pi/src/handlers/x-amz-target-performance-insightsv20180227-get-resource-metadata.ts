import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('PerformanceInsightsv20180227.GetResourceMetadata'),
    }),
  ),
  validator('json', GetResourceMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
