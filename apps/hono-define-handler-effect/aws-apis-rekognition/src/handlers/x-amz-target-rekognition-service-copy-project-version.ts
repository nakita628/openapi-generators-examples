import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceCopyProjectVersionHandler } from '../routes'

export const xAmzTargetRekognitionServiceCopyProjectVersionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CopyProjectVersion',
  postXAmzTargetRekognitionServiceCopyProjectVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
