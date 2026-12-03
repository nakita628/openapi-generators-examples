import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceStartProjectVersionHandler } from '../routes'

export const xAmzTargetRekognitionServiceStartProjectVersionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartProjectVersion',
  postXAmzTargetRekognitionServiceStartProjectVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
