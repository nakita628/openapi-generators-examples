import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeSecurityPolicyHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeSecurityPolicyHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeSecurityPolicy',
  postXAmzTargetTransferServiceDescribeSecurityPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
