import { Elysia } from 'elysia'
import {
  ArnSchema,
  EventTypeSchema,
  InvalidInputExceptionSchema,
  KmsKeyArnSchema,
  MetricAttributeSchema,
  MetricAttributesSchema,
  MetricAttributesNamesListSchema,
  MetricAttributionOutputSchema,
  MetricExpressionSchema,
  MetricNameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3DataConfigSchema,
  S3LocationSchema,
  UpdateMetricAttributionRequestSchema,
  UpdateMetricAttributionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeUpdatemetricattributionModel } from './model'

export const xAmzTargetAmazonpersonalizeUpdatemetricattribution = new Elysia()
  .model({
    Arn: ArnSchema,
    EventType: EventTypeSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    MetricAttribute: MetricAttributeSchema,
    MetricAttributes: MetricAttributesSchema,
    MetricAttributesNamesList: MetricAttributesNamesListSchema,
    MetricAttributionOutput: MetricAttributionOutputSchema,
    MetricExpression: MetricExpressionSchema,
    MetricName: MetricNameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3DataConfig: S3DataConfigSchema,
    S3Location: S3LocationSchema,
    UpdateMetricAttributionRequest: UpdateMetricAttributionRequestSchema,
    UpdateMetricAttributionResponse: UpdateMetricAttributionResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeUpdatemetricattributionModel.UpdateMetricAttributionHeaders,
    body: 'UpdateMetricAttributionRequest',
    response: {
      200: 'UpdateMetricAttributionResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
      483: 'ResourceAlreadyExistsException',
    },
    detail: {
      tags: [],
      description: 'Updates a metric attribution.',
      operationId: 'UpdateMetricAttribution',
    },
  })
