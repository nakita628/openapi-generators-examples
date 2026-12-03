import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStartContentModerationHandler } from '../routes'

export const xAmzTargetRekognitionServiceStartContentModerationHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartContentModeration',
  postXAmzTargetRekognitionServiceStartContentModerationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
