import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceListDatasetEntriesHandler } from '../routes'

export const xAmzTargetRekognitionServiceListDatasetEntriesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.ListDatasetEntries',
  postXAmzTargetRekognitionServiceListDatasetEntriesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
