import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateFeatureGroupHandler } from '../routes'

export const xAmzTargetSageMakerCreateFeatureGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateFeatureGroup',
  postXAmzTargetSageMakerCreateFeatureGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
