import { Hono } from 'hono'
import { postXAmzTargetSageMakerListLabelingJobsForWorkteamHandler } from '../routes'

export const xAmzTargetSageMakerListLabelingJobsForWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam',
  postXAmzTargetSageMakerListLabelingJobsForWorkteamHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
