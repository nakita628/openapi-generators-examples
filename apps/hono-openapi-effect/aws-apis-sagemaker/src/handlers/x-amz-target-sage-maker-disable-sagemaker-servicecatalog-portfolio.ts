import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DisableSagemakerServicecatalogPortfolioOutputSchema,
  DisableSagemakerServicecatalogPortfolioInputSchema,
} from '../components'

export const xAmzTargetSageMakerDisableSagemakerServicecatalogPortfolioHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DisableSagemakerServicecatalogPortfolio',
  describeRoute({
    operationId: 'DisableSagemakerServicecatalogPortfolio',
    description:
      'Disables using Service Catalog in SageMaker. Service Catalog is used to create SageMaker projects.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DisableSagemakerServicecatalogPortfolioOutputSchema),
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
        'x-amz-target': Schema.Literal('SageMaker.DisableSagemakerServicecatalogPortfolio'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DisableSagemakerServicecatalogPortfolioInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
