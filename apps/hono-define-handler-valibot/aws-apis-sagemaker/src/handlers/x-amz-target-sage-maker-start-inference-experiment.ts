import { Hono } from 'hono'
import { postXAmzTargetSageMakerStartInferenceExperimentHandler } from '../routes'

export const xAmzTargetSageMakerStartInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartInferenceExperiment',
  postXAmzTargetSageMakerStartInferenceExperimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
