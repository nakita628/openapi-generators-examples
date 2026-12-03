import { Hono } from 'hono'
import { postXAmzTargetSageMakerListLineageGroupsHandler } from '../routes'

export const xAmzTargetSageMakerListLineageGroupsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListLineageGroups',
  postXAmzTargetSageMakerListLineageGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
