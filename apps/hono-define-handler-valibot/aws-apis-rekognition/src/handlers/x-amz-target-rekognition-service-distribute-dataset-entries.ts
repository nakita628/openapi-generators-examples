import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDistributeDatasetEntriesHandler } from '../routes'

export const xAmzTargetRekognitionServiceDistributeDatasetEntriesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DistributeDatasetEntries',
  postXAmzTargetRekognitionServiceDistributeDatasetEntriesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
