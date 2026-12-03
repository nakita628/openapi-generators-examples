import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStartCelebrityRecognitionHandler } from '../routes'

export const xAmzTargetRekognitionServiceStartCelebrityRecognitionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartCelebrityRecognition',
  postXAmzTargetRekognitionServiceStartCelebrityRecognitionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
