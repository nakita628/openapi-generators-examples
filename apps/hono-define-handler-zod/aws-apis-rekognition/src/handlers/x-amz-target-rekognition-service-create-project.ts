import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceCreateProjectHandler } from '../routes'

export const xAmzTargetRekognitionServiceCreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateProject',
  postXAmzTargetRekognitionServiceCreateProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
