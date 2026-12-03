import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetAggregateResourceConfigResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NoSuchConfigurationAggregatorException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoSuchConfigurationAggregatorExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'OversizedConfigurationItemException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OversizedConfigurationItemExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceNotDiscoveredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotDiscoveredExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('StarlingDoveService.GetAggregateResourceConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetAggregateResourceConfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
