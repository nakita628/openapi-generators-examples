import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GetSagemakerServicecatalogPortfolioStatusOutputSchema,
  GetSagemakerServicecatalogPortfolioStatusInputSchema,
} from '../components'

export const xAmzTargetSageMakerGetSagemakerServicecatalogPortfolioStatusHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetSagemakerServicecatalogPortfolioStatus',
  describeRoute({
    operationId: 'GetSagemakerServicecatalogPortfolioStatus',
    description:
      'Gets the status of Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(GetSagemakerServicecatalogPortfolioStatusOutputSchema),
            ),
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
        'x-amz-target': Schema.Literal('SageMaker.GetSagemakerServicecatalogPortfolioStatus'),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(GetSagemakerServicecatalogPortfolioStatusInputSchema),
  ),
  (c) => { throw new Error('Not implemented') },
)
