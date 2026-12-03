import { Hono } from 'hono'
import { postXAmzTargetAWSMPMeteringServiceResolveCustomerHandler } from '../routes'

export const xAmzTargetAwsmpMeteringServiceResolveCustomerHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPMeteringService.ResolveCustomer',
  postXAmzTargetAWSMPMeteringServiceResolveCustomerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
