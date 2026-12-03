import { Elysia } from 'elysia'
import {
  DeleteExperimentRequestSchema,
  DeleteExperimentResponseSchema,
  ExperimentArnSchema,
  ExperimentEntityNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteexperimentModel } from './model'

export const xAmzTargetSagemakerDeleteexperiment = new Elysia()
  .model({
    DeleteExperimentRequest: DeleteExperimentRequestSchema,
    DeleteExperimentResponse: DeleteExperimentResponseSchema,
    ExperimentArn: ExperimentArnSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteExperiment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteexperimentModel.DeleteExperimentHeaders,
    body: 'DeleteExperimentRequest',
    response: { 200: 'DeleteExperimentResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Deletes an SageMaker experiment. All trials associated with the experiment must be deleted first. Use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListTrials.html">ListTrials</a> API to get a list of the trials associated with the experiment.',
      operationId: 'DeleteExperiment',
    },
  })
