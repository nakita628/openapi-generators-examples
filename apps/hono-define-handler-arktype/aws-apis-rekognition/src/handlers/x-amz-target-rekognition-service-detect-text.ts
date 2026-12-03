import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDetectTextHandler } from '../routes'

export const xAmzTargetRekognitionServiceDetectTextHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectText',
  postXAmzTargetRekognitionServiceDetectTextHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
