import { Hono } from 'hono'
import { postXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobHandler } from '../routes'

export const xAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob',
  postXAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
