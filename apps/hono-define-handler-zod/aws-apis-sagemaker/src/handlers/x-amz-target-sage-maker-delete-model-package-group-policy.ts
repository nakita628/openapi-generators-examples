import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteModelPackageGroupPolicyHandler } from '../routes'

export const xAmzTargetSageMakerDeleteModelPackageGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy',
  postXAmzTargetSageMakerDeleteModelPackageGroupPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
