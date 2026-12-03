import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceDescribeCustomerMetadataHandler } from '../routes'

export const xAmzTargetOvertureServiceDescribeCustomerMetadataHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeCustomerMetadata',
  postXAmzTargetOvertureServiceDescribeCustomerMetadataHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
