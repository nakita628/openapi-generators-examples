import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  DescribeMetricAttributionRequestSchema,
  DescribeMetricAttributionResponseSchema,
  FailureReasonSchema,
  InvalidInputExceptionSchema,
  KmsKeyArnSchema,
  MetricAttributionSchema,
  MetricAttributionOutputSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3DataConfigSchema,
  S3LocationSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribemetricattributionModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribemetricattribution = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    DescribeMetricAttributionRequest: DescribeMetricAttributionRequestSchema,
    DescribeMetricAttributionResponse: DescribeMetricAttributionResponseSchema,
    FailureReason: FailureReasonSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    MetricAttribution: MetricAttributionSchema,
    MetricAttributionOutput: MetricAttributionOutputSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3DataConfig: S3DataConfigSchema,
    S3Location: S3LocationSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonpersonalizeDescribemetricattributionModel.DescribeMetricAttributionHeaders,
    body: 'DescribeMetricAttributionRequest',
    response: {
      200: 'DescribeMetricAttributionResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Describes a metric attribution.',
      operationId: 'DescribeMetricAttribution',
    },
  })
