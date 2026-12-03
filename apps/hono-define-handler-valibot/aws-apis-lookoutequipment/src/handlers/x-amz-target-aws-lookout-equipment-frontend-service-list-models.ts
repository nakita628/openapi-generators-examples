import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceListModelsHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceListModelsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListModelsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
