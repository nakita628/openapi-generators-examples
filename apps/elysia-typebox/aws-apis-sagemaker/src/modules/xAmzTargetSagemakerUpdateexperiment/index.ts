import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  ExperimentArnSchema,
  ExperimentDescriptionSchema,
  ExperimentEntityNameSchema,
  ResourceNotFoundSchema,
  UpdateExperimentRequestSchema,
  UpdateExperimentResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdateexperimentModel } from './model'

export const xAmzTargetSagemakerUpdateexperiment = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    ExperimentArn: ExperimentArnSchema,
    ExperimentDescription: ExperimentDescriptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    UpdateExperimentRequest: UpdateExperimentRequestSchema,
    UpdateExperimentResponse: UpdateExperimentResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateExperiment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdateexperimentModel.UpdateExperimentHeaders,
    body: 'UpdateExperimentRequest',
    response: {
      200: 'UpdateExperimentResponse',
      480: 'ConflictException',
      481: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description:
        'Adds, updates, or removes the description of an experiment. Updates the display name of an experiment.',
      operationId: 'UpdateExperiment',
    },
  })
