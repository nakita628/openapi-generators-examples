import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  InferenceExperimentArnSchema,
  InferenceExperimentNameSchema,
  InferenceExperimentStatusReasonSchema,
  InferenceExperimentStopDesiredStateSchema,
  InstanceTypeSchema,
  ModelInfrastructureConfigSchema,
  ModelInfrastructureTypeSchema,
  ModelNameSchema,
  ModelVariantActionSchema,
  ModelVariantActionMapSchema,
  ModelVariantConfigSchema,
  ModelVariantConfigListSchema,
  ModelVariantNameSchema,
  RealTimeInferenceConfigSchema,
  ResourceNotFoundSchema,
  StopInferenceExperimentRequestSchema,
  StopInferenceExperimentResponseSchema,
  TaskCountSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStopinferenceexperimentModel } from './model'

export const xAmzTargetSagemakerStopinferenceexperiment = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    InferenceExperimentArn: InferenceExperimentArnSchema,
    InferenceExperimentName: InferenceExperimentNameSchema,
    InferenceExperimentStatusReason: InferenceExperimentStatusReasonSchema,
    InferenceExperimentStopDesiredState: InferenceExperimentStopDesiredStateSchema,
    InstanceType: InstanceTypeSchema,
    ModelInfrastructureConfig: ModelInfrastructureConfigSchema,
    ModelInfrastructureType: ModelInfrastructureTypeSchema,
    ModelName: ModelNameSchema,
    ModelVariantAction: ModelVariantActionSchema,
    ModelVariantActionMap: ModelVariantActionMapSchema,
    ModelVariantConfig: ModelVariantConfigSchema,
    ModelVariantConfigList: ModelVariantConfigListSchema,
    ModelVariantName: ModelVariantNameSchema,
    RealTimeInferenceConfig: RealTimeInferenceConfigSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StopInferenceExperimentRequest: StopInferenceExperimentRequestSchema,
    StopInferenceExperimentResponse: StopInferenceExperimentResponseSchema,
    TaskCount: TaskCountSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopInferenceExperiment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStopinferenceexperimentModel.StopInferenceExperimentHeaders,
    body: 'StopInferenceExperimentRequest',
    response: {
      200: 'StopInferenceExperimentResponse',
      480: 'ConflictException',
      481: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description: 'Stops an inference experiment.',
      operationId: 'StopInferenceExperiment',
    },
  })
