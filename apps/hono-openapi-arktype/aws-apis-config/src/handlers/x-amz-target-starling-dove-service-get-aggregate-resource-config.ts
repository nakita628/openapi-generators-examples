import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.GetAggregateResourceConfig'",
    }),
  ),
  validator('json', GetAggregateResourceConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
