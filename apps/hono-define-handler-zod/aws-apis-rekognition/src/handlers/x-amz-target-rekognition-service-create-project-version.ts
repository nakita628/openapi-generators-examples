import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceCreateProjectVersionHandler } from '../routes'

export const xAmzTargetRekognitionServiceCreateProjectVersionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateProjectVersion',
  postXAmzTargetRekognitionServiceCreateProjectVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
