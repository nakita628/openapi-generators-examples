import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101BatchDisassociateResourceHandler } from '../routes'

export const xAmzTargetAwsfms20180101BatchDisassociateResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource',
  postXAmzTargetAWSFMS20180101BatchDisassociateResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
