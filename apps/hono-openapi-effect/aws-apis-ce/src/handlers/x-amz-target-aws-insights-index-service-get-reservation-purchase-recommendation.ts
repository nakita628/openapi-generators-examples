import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DataUnavailableExceptionSchema,
  GetReservationPurchaseRecommendationResponseSchema,
  GetReservationPurchaseRecommendationRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetReservationPurchaseRecommendationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation',
    describeRoute({
      operationId: 'GetReservationPurchaseRecommendation',
      description:
        '<p>Gets recommendations for reservation purchases. These recommendations might help you to reduce your costs. Reservations provide a discounted hourly rate (up to 75%) compared to On-Demand pricing.</p> <p>Amazon Web Services generates your recommendations by identifying your On-Demand usage during a specific time period and collecting your usage into categories that are eligible for a reservation. After Amazon Web Services has these categories, it simulates every combination of reservations in each category of usage to identify the best number of each type of Reserved Instance (RI) to purchase to maximize your estimated savings. </p> <p>For example, Amazon Web Services automatically aggregates your Amazon EC2 Linux, shared tenancy, and c4 family usage in the US West (Oregon) Region and recommends that you buy size-flexible regional reservations to apply to the c4 family usage. Amazon Web Services recommends the smallest size instance in an instance family. This makes it easier to purchase a size-flexible Reserved Instance (RI). Amazon Web Services also shows the equal number of normalized units. This way, you can purchase any instance size that you want. For this example, your RI recommendation is for <code>c4.large</code> because that is the smallest size instance in the c4 instance family.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetReservationPurchaseRecommendationResponseSchema),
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
          description: 'DataUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataUnavailableExceptionSchema)),
            },
          },
        },
        '482': {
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
            'AWSInsightsIndexService.GetReservationPurchaseRecommendation',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetReservationPurchaseRecommendationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
