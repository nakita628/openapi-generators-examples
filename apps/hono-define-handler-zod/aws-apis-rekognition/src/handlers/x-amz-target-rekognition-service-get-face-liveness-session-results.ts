import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsHandler } from '../routes'

export const xAmzTargetRekognitionServiceGetFaceLivenessSessionResultsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults',
  postXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
