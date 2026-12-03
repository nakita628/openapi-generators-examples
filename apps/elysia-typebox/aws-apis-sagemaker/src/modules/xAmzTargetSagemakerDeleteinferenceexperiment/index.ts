import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DeleteInferenceExperimentRequestSchema,
  DeleteInferenceExperimentResponseSchema,
  InferenceExperimentArnSchema,
  InferenceExperimentNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteinferenceexperimentModel } from './model'

export const xAmzTargetSagemakerDeleteinferenceexperiment = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DeleteInferenceExperimentRequest: DeleteInferenceExperimentRequestSchema,
    DeleteInferenceExperimentResponse: DeleteInferenceExperimentResponseSchema,
    InferenceExperimentArn: InferenceExperimentArnSchema,
    InferenceExperimentName: InferenceExperimentNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteInferenceExperiment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteinferenceexperimentModel.DeleteInferenceExperimentHeaders,
    body: 'DeleteInferenceExperimentRequest',
    response: {
      200: 'DeleteInferenceExperimentResponse',
      480: 'ConflictException',
      481: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an inference experiment.</p> <note> <p> This operation does not delete your endpoint, variants, or any underlying resources. This operation only deletes the metadata of your experiment. </p> </note>',
      operationId: 'DeleteInferenceExperiment',
    },
  })
