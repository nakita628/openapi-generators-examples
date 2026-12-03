import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDetectModerationLabelsHandler } from '../routes'

export const xAmzTargetRekognitionServiceDetectModerationLabelsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectModerationLabels',
  postXAmzTargetRekognitionServiceDetectModerationLabelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
