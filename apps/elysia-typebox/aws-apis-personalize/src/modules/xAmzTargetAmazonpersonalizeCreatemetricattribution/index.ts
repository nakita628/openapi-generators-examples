import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreateMetricAttributionRequestSchema,
  CreateMetricAttributionResponseSchema,
  EventTypeSchema,
  InvalidInputExceptionSchema,
  KmsKeyArnSchema,
  LimitExceededExceptionSchema,
  MetricAttributeSchema,
  MetricAttributesSchema,
  MetricAttributionOutputSchema,
  MetricExpressionSchema,
  MetricNameSchema,
  NameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3DataConfigSchema,
  S3LocationSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeCreatemetricattributionModel } from './model'

export const xAmzTargetAmazonpersonalizeCreatemetricattribution = new Elysia()
  .model({
    Arn: ArnSchema,
    CreateMetricAttributionRequest: CreateMetricAttributionRequestSchema,
    CreateMetricAttributionResponse: CreateMetricAttributionResponseSchema,
    EventType: EventTypeSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MetricAttribute: MetricAttributeSchema,
    MetricAttributes: MetricAttributesSchema,
    MetricAttributionOutput: MetricAttributionOutputSchema,
    MetricExpression: MetricExpressionSchema,
    MetricName: MetricNameSchema,
    Name: NameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3DataConfig: S3DataConfigSchema,
    S3Location: S3LocationSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeCreatemetricattributionModel.CreateMetricAttributionHeaders,
    body: 'CreateMetricAttributionRequest',
    response: {
      200: 'CreateMetricAttributionResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceAlreadyExistsException',
      483: 'ResourceInUseException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates a metric attribution. A metric attribution creates reports on the data that you import into Amazon Personalize. Depending on how you imported the data, you can view reports in Amazon CloudWatch or Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
      operationId: 'CreateMetricAttribution',
    },
  })
