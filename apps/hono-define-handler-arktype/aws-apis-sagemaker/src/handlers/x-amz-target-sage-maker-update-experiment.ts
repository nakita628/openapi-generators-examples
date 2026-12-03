import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateExperimentHandler } from '../routes'

export const xAmzTargetSageMakerUpdateExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateExperiment',
  postXAmzTargetSageMakerUpdateExperimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
