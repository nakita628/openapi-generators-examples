import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateManagedInstanceRoleHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateManagedInstanceRoleHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateManagedInstanceRole',
  postXAmzTargetAmazonSSMUpdateManagedInstanceRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
