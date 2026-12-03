import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteFeatureGroupHandler } from '../routes'

export const xAmzTargetSageMakerDeleteFeatureGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteFeatureGroup',
  postXAmzTargetSageMakerDeleteFeatureGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
