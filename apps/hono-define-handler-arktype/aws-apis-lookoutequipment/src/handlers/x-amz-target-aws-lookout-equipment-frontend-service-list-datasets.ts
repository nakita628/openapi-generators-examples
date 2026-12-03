import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceListDatasetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
