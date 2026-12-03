import { Hono } from 'hono'
import { postXAmzTargetSageMakerListExperimentsHandler } from '../routes'

export const xAmzTargetSageMakerListExperimentsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListExperiments',
  postXAmzTargetSageMakerListExperimentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
