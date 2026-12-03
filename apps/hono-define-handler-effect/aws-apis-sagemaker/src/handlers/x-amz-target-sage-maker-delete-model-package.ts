import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteModelPackageHandler } from '../routes'

export const xAmzTargetSageMakerDeleteModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelPackage',
  postXAmzTargetSageMakerDeleteModelPackageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
