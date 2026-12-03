import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceUpdateDatasetEntriesHandler } from '../routes'

export const xAmzTargetRekognitionServiceUpdateDatasetEntriesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.UpdateDatasetEntries',
  postXAmzTargetRekognitionServiceUpdateDatasetEntriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
