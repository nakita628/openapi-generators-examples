import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceGetCelebrityInfoHandler } from '../routes'

export const xAmzTargetRekognitionServiceGetCelebrityInfoHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetCelebrityInfo',
  postXAmzTargetRekognitionServiceGetCelebrityInfoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
