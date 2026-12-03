import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStopProjectVersionHandler } from '../routes'

export const xAmzTargetRekognitionServiceStopProjectVersionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StopProjectVersion',
  postXAmzTargetRekognitionServiceStopProjectVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
