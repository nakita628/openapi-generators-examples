import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDescribeModelHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeModel',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
