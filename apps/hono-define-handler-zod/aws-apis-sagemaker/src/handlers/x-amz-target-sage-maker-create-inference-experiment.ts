import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateInferenceExperimentHandler } from '../routes'

export const xAmzTargetSageMakerCreateInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateInferenceExperiment',
  postXAmzTargetSageMakerCreateInferenceExperimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
