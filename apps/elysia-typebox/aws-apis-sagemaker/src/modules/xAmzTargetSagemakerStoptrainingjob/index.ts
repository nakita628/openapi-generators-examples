import { Elysia, t } from 'elysia'
import {
  ResourceNotFoundSchema,
  StopTrainingJobRequestSchema,
  TrainingJobNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStoptrainingjobModel } from './model'

export const xAmzTargetSagemakerStoptrainingjob = new Elysia()
  .model({
    ResourceNotFound: ResourceNotFoundSchema,
    StopTrainingJobRequest: StopTrainingJobRequestSchema,
    TrainingJobName: TrainingJobNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopTrainingJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStoptrainingjobModel.StopTrainingJobHeaders,
    body: 'StopTrainingJobRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Stops a training job. To stop a job, SageMaker sends the algorithm the <code>SIGTERM</code> signal, which delays job termination for 120 seconds. Algorithms might use this 120-second window to save the model artifacts, so the results of the training is not lost. </p> <p>When it receives a <code>StopTrainingJob</code> request, SageMaker changes the status of the job to <code>Stopping</code>. After SageMaker stops the job, it sets the status to <code>Stopped</code>.</p>',
      operationId: 'StopTrainingJob',
    },
  })
