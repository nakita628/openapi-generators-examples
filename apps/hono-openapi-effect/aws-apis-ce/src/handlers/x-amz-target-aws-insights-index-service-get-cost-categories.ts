import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  BillExpirationExceptionSchema,
  DataUnavailableExceptionSchema,
  RequestChangedExceptionSchema,
  GetCostCategoriesResponseSchema,
  GetCostCategoriesRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetCostCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetCostCategories',
  describeRoute({
    operationId: 'GetCostCategories',
    description:
      '<p>Retrieves an array of Cost Category names and values incurred cost.</p> <note> <p>If some Cost Category names and values are not associated with any cost, they will not be returned by this API.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetCostCategoriesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'BillExpirationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BillExpirationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DataUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DataUnavailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'RequestChangedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RequestChangedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.GetCostCategories'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetCostCategoriesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
