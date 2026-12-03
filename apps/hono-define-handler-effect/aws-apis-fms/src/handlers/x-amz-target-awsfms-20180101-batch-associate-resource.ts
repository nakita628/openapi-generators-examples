import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101BatchAssociateResourceHandler } from '../routes'

export const xAmzTargetAwsfms20180101BatchAssociateResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource',
  postXAmzTargetAWSFMS20180101BatchAssociateResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
