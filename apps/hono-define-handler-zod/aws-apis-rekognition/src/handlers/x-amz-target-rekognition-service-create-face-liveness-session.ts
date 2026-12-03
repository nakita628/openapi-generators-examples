import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceCreateFaceLivenessSessionHandler } from '../routes'

export const xAmzTargetRekognitionServiceCreateFaceLivenessSessionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateFaceLivenessSession',
  postXAmzTargetRekognitionServiceCreateFaceLivenessSessionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
