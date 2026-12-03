import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDeleteDatasetHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteDataset',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
