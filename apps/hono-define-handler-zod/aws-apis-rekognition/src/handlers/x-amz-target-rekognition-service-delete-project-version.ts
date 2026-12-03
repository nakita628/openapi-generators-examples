import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDeleteProjectVersionHandler } from '../routes'

export const xAmzTargetRekognitionServiceDeleteProjectVersionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteProjectVersion',
  postXAmzTargetRekognitionServiceDeleteProjectVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
