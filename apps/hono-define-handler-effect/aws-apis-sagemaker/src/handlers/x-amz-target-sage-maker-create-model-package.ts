import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateModelPackageHandler } from '../routes'

export const xAmzTargetSageMakerCreateModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelPackage',
  postXAmzTargetSageMakerCreateModelPackageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
