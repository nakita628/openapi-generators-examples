import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDescribeLabelHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
