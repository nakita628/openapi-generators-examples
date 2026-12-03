import { Hono } from 'hono'
import { postXAmzTargetSageMakerListHyperParameterTuningJobsHandler } from '../routes'

export const xAmzTargetSageMakerListHyperParameterTuningJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs',
  postXAmzTargetSageMakerListHyperParameterTuningJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
