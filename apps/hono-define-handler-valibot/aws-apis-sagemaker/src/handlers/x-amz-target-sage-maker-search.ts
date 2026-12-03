import { Hono } from 'hono'
import { postXAmzTargetSageMakerSearchHandler } from '../routes'

export const xAmzTargetSageMakerSearchHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.Search',
  postXAmzTargetSageMakerSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
