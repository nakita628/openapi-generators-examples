import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceGetLabelDetectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceGetLabelDetectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetLabelDetection',
  postXAmzTargetRekognitionServiceGetLabelDetectionHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
