import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteAlgorithmHandler } from '../routes'

export const xAmzTargetSageMakerDeleteAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteAlgorithm',
  postXAmzTargetSageMakerDeleteAlgorithmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
