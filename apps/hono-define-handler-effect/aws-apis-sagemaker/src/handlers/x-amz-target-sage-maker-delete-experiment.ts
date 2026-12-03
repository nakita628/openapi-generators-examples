import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteExperimentHandler } from '../routes'

export const xAmzTargetSageMakerDeleteExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteExperiment',
  postXAmzTargetSageMakerDeleteExperimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
