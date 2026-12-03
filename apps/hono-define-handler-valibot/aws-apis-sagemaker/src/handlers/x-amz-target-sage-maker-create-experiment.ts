import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateExperimentHandler } from '../routes'

export const xAmzTargetSageMakerCreateExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateExperiment',
  postXAmzTargetSageMakerCreateExperimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
