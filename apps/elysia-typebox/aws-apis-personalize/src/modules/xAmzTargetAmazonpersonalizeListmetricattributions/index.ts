import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  FailureReasonSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListMetricAttributionsRequestSchema,
  ListMetricAttributionsResponseSchema,
  MaxResultsSchema,
  MetricAttributionSummarySchema,
  MetricAttributionsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListmetricattributionsModel } from './model'

export const xAmzTargetAmazonpersonalizeListmetricattributions = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    FailureReason: FailureReasonSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListMetricAttributionsRequest: ListMetricAttributionsRequestSchema,
    ListMetricAttributionsResponse: ListMetricAttributionsResponseSchema,
    MaxResults: MaxResultsSchema,
    MetricAttributionSummary: MetricAttributionSummarySchema,
    MetricAttributions: MetricAttributionsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonpersonalizeListmetricattributionsModel.ListMetricAttributionsQuery,
      headers: XAmzTargetAmazonpersonalizeListmetricattributionsModel.ListMetricAttributionsHeaders,
      body: 'ListMetricAttributionsRequest',
      response: {
        200: 'ListMetricAttributionsResponse',
        480: 'InvalidInputException',
        481: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description: 'Lists metric attributions.',
        operationId: 'ListMetricAttributions',
      },
    },
  )
