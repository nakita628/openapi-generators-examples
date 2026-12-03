import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListSavingsPlansPurchaseRecommendationGenerationResponseSchema,
  ListSavingsPlansPurchaseRecommendationGenerationRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
    describeRoute({
      operationId: 'ListSavingsPlansPurchaseRecommendationGeneration',
      description:
        'Retrieves a list of your historical recommendation generations within the past 30 days.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ListSavingsPlansPurchaseRecommendationGenerationResponseSchema,
                ),
              ),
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
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(ListSavingsPlansPurchaseRecommendationGenerationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
