import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateAlgorithmHandler } from '../routes'

export const xAmzTargetSageMakerCreateAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateAlgorithm',
  postXAmzTargetSageMakerCreateAlgorithmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
