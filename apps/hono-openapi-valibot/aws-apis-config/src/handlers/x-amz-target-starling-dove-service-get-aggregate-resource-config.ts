import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  GetAggregateResourceConfigResponseSchema,
  GetAggregateResourceConfigRequestSchema,
  OversizedConfigurationItemExceptionSchema,
  ResourceNotDiscoveredExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetAggregateResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig',
  describeRoute({
    operationId: 'GetAggregateResourceConfig',
    description:
      'Returns configuration item that is aggregated for your specific resource in a specific source account and region.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetAggregateResourceConfigResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'NoSuchConfigurationAggregatorException',
        content: {
          'application/json': { schema: resolver(NoSuchConfigurationAggregatorExceptionSchema) },
        },
      },
      '482': {
        description: 'OversizedConfigurationItemException',
        content: {
          'application/json': { schema: resolver(OversizedConfigurationItemExceptionSchema) },
        },
      },
      '483': {
        description: 'ResourceNotDiscoveredException',
        content: { 'application/json': { schema: resolver(ResourceNotDiscoveredExceptionSchema) } },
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
      'x-amz-target': v.literal('StarlingDoveService.GetAggregateResourceConfig'),
    }),
  ),
  validator('json', GetAggregateResourceConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
