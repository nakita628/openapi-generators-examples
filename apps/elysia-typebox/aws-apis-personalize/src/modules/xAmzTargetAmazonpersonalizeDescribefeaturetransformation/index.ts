import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  DescribeFeatureTransformationRequestSchema,
  DescribeFeatureTransformationResponseSchema,
  FeatureTransformationSchema,
  FeaturizationParametersSchema,
  InvalidInputExceptionSchema,
  NameSchema,
  ParameterValueSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribefeaturetransformationModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribefeaturetransformation = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    DescribeFeatureTransformationRequest: DescribeFeatureTransformationRequestSchema,
    DescribeFeatureTransformationResponse: DescribeFeatureTransformationResponseSchema,
    FeatureTransformation: FeatureTransformationSchema,
    FeaturizationParameters: FeaturizationParametersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Name: NameSchema,
    ParameterValue: ParameterValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonpersonalizeDescribefeaturetransformationModel.DescribeFeatureTransformationHeaders,
      body: 'DescribeFeatureTransformationRequest',
      response: {
        200: 'DescribeFeatureTransformationResponse',
        480: 'InvalidInputException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Describes the given feature transformation.',
        operationId: 'DescribeFeatureTransformation',
      },
    },
  )
