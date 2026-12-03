import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDetectCustomLabelsHandler } from '../routes'

export const xAmzTargetRekognitionServiceDetectCustomLabelsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectCustomLabels',
  postXAmzTargetRekognitionServiceDetectCustomLabelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
