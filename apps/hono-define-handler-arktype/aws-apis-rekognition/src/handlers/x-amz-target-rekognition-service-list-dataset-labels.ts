import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceListDatasetLabelsHandler } from '../routes'

export const xAmzTargetRekognitionServiceListDatasetLabelsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.ListDatasetLabels',
  postXAmzTargetRekognitionServiceListDatasetLabelsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
