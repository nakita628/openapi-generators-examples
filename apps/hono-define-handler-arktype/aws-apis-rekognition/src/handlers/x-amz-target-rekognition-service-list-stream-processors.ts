import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceListStreamProcessorsHandler } from '../routes'

export const xAmzTargetRekognitionServiceListStreamProcessorsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.ListStreamProcessors',
  postXAmzTargetRekognitionServiceListStreamProcessorsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
