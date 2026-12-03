import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceGetContentModerationHandler } from '../routes'

export const xAmzTargetRekognitionServiceGetContentModerationHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetContentModeration',
  postXAmzTargetRekognitionServiceGetContentModerationHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
