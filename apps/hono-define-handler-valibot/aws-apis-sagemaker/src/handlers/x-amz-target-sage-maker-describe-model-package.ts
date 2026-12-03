import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeModelPackageHandler } from '../routes'

export const xAmzTargetSageMakerDescribeModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelPackage',
  postXAmzTargetSageMakerDescribeModelPackageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
