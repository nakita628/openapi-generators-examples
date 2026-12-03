import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetSavingsPlansPurchaseRecommendationResponseSchema,
  GetSavingsPlansPurchaseRecommendationRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetSavingsPlansPurchaseRecommendationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation',
    describeRoute({
      operationId: 'GetSavingsPlansPurchaseRecommendation',
      description:
        'Retrieves the Savings Plans recommendations for your account. First use <code>StartSavingsPlansPurchaseRecommendationGeneration</code> to generate a new set of recommendations, and then use <code>GetSavingsPlansPurchaseRecommendation</code> to retrieve them.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetSavingsPlansPurchaseRecommendationResponseSchema),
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
            'AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(GetSavingsPlansPurchaseRecommendationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
