import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteModelPackageGroupHandler } from '../routes'

export const xAmzTargetSageMakerDeleteModelPackageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelPackageGroup',
  postXAmzTargetSageMakerDeleteModelPackageGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
