import { Elysia } from 'elysia'
import {
  ComponentConfigurationSchema,
  ComponentNameSchema,
  DescribeComponentConfigurationRecommendationRequestSchema,
  DescribeComponentConfigurationRecommendationResponseSchema,
  InternalServerExceptionSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  TierSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceDescribecomponentconfigurationrecommendationModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceDescribecomponentconfigurationrecommendation =
  new Elysia()
    .model({
      ComponentConfiguration: ComponentConfigurationSchema,
      ComponentName: ComponentNameSchema,
      DescribeComponentConfigurationRecommendationRequest:
        DescribeComponentConfigurationRecommendationRequestSchema,
      DescribeComponentConfigurationRecommendationResponse:
        DescribeComponentConfigurationRecommendationResponseSchema,
      InternalServerException: InternalServerExceptionSchema,
      ResourceGroupName: ResourceGroupNameSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      Tier: TierSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetEc2windowsbarleyserviceDescribecomponentconfigurationrecommendationModel.DescribeComponentConfigurationRecommendationHeaders,
        body: 'DescribeComponentConfigurationRecommendationRequest',
        response: {
          200: 'DescribeComponentConfigurationRecommendationResponse',
          480: 'ResourceNotFoundException',
          481: 'ValidationException',
          482: 'InternalServerException',
        },
        detail: {
          tags: [],
          description: 'Describes the recommended monitoring configuration of the component.',
          operationId: 'DescribeComponentConfigurationRecommendation',
        },
      },
    )
