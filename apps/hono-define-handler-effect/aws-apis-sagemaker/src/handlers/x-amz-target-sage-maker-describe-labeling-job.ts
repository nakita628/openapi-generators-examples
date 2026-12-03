import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeLabelingJobHandler } from '../routes'

export const xAmzTargetSageMakerDescribeLabelingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeLabelingJob',
  postXAmzTargetSageMakerDescribeLabelingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
