import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateModelPackageHandler } from '../routes'

export const xAmzTargetSageMakerUpdateModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateModelPackage',
  postXAmzTargetSageMakerUpdateModelPackageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
