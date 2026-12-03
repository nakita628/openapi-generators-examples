import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateCostCategoryDefinitionResponseSchema,
  UpdateCostCategoryDefinitionRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceUpdateCostCategoryDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition',
  describeRoute({
    operationId: 'UpdateCostCategoryDefinition',
    description:
      'Updates an existing Cost Category. Changes made to the Cost Category rules will be used to categorize the current month’s expenses and future expenses. This won’t change categorization for the previous months.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateCostCategoryDefinitionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.UpdateCostCategoryDefinition'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateCostCategoryDefinitionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
