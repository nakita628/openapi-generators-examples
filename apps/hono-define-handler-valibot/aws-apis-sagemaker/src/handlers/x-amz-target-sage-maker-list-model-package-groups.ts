import { Hono } from 'hono'
import { postXAmzTargetSageMakerListModelPackageGroupsHandler } from '../routes'

export const xAmzTargetSageMakerListModelPackageGroupsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelPackageGroups',
  postXAmzTargetSageMakerListModelPackageGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
