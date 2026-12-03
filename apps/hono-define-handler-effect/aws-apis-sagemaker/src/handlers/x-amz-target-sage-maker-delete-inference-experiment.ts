import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteInferenceExperimentHandler } from '../routes'

export const xAmzTargetSageMakerDeleteInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteInferenceExperiment',
  postXAmzTargetSageMakerDeleteInferenceExperimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
