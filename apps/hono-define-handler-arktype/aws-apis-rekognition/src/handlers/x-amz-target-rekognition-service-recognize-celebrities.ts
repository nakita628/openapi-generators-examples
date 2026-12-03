import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceRecognizeCelebritiesHandler } from '../routes'

export const xAmzTargetRekognitionServiceRecognizeCelebritiesHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.RecognizeCelebrities',
  postXAmzTargetRekognitionServiceRecognizeCelebritiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
