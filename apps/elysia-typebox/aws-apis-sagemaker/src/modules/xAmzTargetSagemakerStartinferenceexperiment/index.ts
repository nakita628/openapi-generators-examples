import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  InferenceExperimentArnSchema,
  InferenceExperimentNameSchema,
  ResourceNotFoundSchema,
  StartInferenceExperimentRequestSchema,
  StartInferenceExperimentResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStartinferenceexperimentModel } from './model'

export const xAmzTargetSagemakerStartinferenceexperiment = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    InferenceExperimentArn: InferenceExperimentArnSchema,
    InferenceExperimentName: InferenceExperimentNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StartInferenceExperimentRequest: StartInferenceExperimentRequestSchema,
    StartInferenceExperimentResponse: StartInferenceExperimentResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StartInferenceExperiment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStartinferenceexperimentModel.StartInferenceExperimentHeaders,
    body: 'StartInferenceExperimentRequest',
    response: {
      200: 'StartInferenceExperimentResponse',
      480: 'ConflictException',
      481: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description: 'Starts an inference experiment.',
      operationId: 'StartInferenceExperiment',
    },
  })
