import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  InvalidFilterExceptionSchema,
  ListTargetedSentimentDetectionJobsResponseSchema,
  ListTargetedSentimentDetectionJobsRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127ListTargetedSentimentDetectionJobsHandler =
  new Hono().post(
    '/#X-Amz-Target=Comprehend_20171127.ListTargetedSentimentDetectionJobs',
    describeRoute({
      operationId: 'ListTargetedSentimentDetectionJobs',
      description: 'Gets a list of targeted sentiment detection jobs that you have submitted.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListTargetedSentimentDetectionJobsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidFilterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidFilterExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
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
          'x-amz-target': Schema.Literal('Comprehend_20171127.ListTargetedSentimentDetectionJobs'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ListTargetedSentimentDetectionJobsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
