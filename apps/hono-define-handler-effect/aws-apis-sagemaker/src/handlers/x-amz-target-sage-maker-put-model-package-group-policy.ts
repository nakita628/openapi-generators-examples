import { Hono } from 'hono'
import { postXAmzTargetSageMakerPutModelPackageGroupPolicyHandler } from '../routes'

export const xAmzTargetSageMakerPutModelPackageGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy',
  postXAmzTargetSageMakerPutModelPackageGroupPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
