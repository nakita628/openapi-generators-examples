import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateModelPackageGroupHandler } from '../routes'

export const xAmzTargetSageMakerCreateModelPackageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelPackageGroup',
  postXAmzTargetSageMakerCreateModelPackageGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
