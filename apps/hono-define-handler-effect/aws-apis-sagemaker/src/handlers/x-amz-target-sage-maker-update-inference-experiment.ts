import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateInferenceExperimentHandler } from '../routes'

export const xAmzTargetSageMakerUpdateInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateInferenceExperiment',
  postXAmzTargetSageMakerUpdateInferenceExperimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
