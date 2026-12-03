import { Hono } from 'hono'
import { postXAmzTargetSageMakerListModelPackagesHandler } from '../routes'

export const xAmzTargetSageMakerListModelPackagesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelPackages',
  postXAmzTargetSageMakerListModelPackagesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
