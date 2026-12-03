import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceCreateDatasetHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateDataset',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
