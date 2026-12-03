import { Hono } from 'hono'
import { postXAmzTargetSageMakerListFeatureGroupsHandler } from '../routes'

export const xAmzTargetSageMakerListFeatureGroupsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListFeatureGroups',
  postXAmzTargetSageMakerListFeatureGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
