import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDeleteProjectPolicyHandler } from '../routes'

export const xAmzTargetRekognitionServiceDeleteProjectPolicyHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteProjectPolicy',
  postXAmzTargetRekognitionServiceDeleteProjectPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
