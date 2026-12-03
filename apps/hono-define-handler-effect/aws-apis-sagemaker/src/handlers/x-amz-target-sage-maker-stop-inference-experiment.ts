import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopInferenceExperimentHandler } from '../routes'

export const xAmzTargetSageMakerStopInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopInferenceExperiment',
  postXAmzTargetSageMakerStopInferenceExperimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
