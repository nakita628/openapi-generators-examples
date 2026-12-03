import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDetectLabelsHandler } from '../routes'

export const xAmzTargetRekognitionServiceDetectLabelsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectLabels',
  postXAmzTargetRekognitionServiceDetectLabelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
