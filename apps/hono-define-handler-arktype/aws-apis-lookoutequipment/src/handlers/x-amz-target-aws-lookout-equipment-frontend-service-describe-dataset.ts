import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDescribeDatasetHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataset',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
