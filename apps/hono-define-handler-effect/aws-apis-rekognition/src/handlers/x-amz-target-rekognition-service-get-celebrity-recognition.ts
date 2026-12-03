import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceGetCelebrityRecognitionHandler } from '../routes'

export const xAmzTargetRekognitionServiceGetCelebrityRecognitionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetCelebrityRecognition',
  postXAmzTargetRekognitionServiceGetCelebrityRecognitionHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
