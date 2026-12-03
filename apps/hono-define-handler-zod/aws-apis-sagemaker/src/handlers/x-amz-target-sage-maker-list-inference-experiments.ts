import { Hono } from 'hono'
import { postXAmzTargetSageMakerListInferenceExperimentsHandler } from '../routes'

export const xAmzTargetSageMakerListInferenceExperimentsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListInferenceExperiments',
  postXAmzTargetSageMakerListInferenceExperimentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
