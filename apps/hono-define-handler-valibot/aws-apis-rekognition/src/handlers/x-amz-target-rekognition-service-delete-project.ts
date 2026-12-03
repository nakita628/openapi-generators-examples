import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDeleteProjectHandler } from '../routes'

export const xAmzTargetRekognitionServiceDeleteProjectHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteProject',
  postXAmzTargetRekognitionServiceDeleteProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
