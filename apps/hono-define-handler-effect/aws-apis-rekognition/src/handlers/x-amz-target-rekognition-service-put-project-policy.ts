import { Hono } from 'hono'
import { postXAmzTargetRekognitionServicePutProjectPolicyHandler } from '../routes'

export const xAmzTargetRekognitionServicePutProjectPolicyHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.PutProjectPolicy',
  postXAmzTargetRekognitionServicePutProjectPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
