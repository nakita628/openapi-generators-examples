import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateFeatureGroupHandler } from '../routes'

export const xAmzTargetSageMakerUpdateFeatureGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateFeatureGroup',
  postXAmzTargetSageMakerUpdateFeatureGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
