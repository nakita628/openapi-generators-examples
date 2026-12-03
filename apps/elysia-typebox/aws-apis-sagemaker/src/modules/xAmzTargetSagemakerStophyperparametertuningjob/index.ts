import { Elysia, t } from 'elysia'
import {
  HyperParameterTuningJobNameSchema,
  ResourceNotFoundSchema,
  StopHyperParameterTuningJobRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStophyperparametertuningjobModel } from './model'

export const xAmzTargetSagemakerStophyperparametertuningjob = new Elysia()
  .model({
    HyperParameterTuningJobName: HyperParameterTuningJobNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StopHyperParameterTuningJobRequest: StopHyperParameterTuningJobRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopHyperParameterTuningJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStophyperparametertuningjobModel.StopHyperParameterTuningJobHeaders,
    body: 'StopHyperParameterTuningJobRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Stops a running hyperparameter tuning job and all running training jobs that the tuning job launched.</p> <p>All model artifacts output from the training jobs are stored in Amazon Simple Storage Service (Amazon S3). All data that the training jobs write to Amazon CloudWatch Logs are still available in CloudWatch. After the tuning job moves to the <code>Stopped</code> state, it releases all reserved resources for the tuning job.</p>',
      operationId: 'StopHyperParameterTuningJob',
    },
  })
