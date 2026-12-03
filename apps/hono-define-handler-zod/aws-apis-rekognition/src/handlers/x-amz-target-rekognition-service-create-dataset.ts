import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceCreateDatasetHandler } from '../routes'

export const xAmzTargetRekognitionServiceCreateDatasetHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.CreateDataset',
  postXAmzTargetRekognitionServiceCreateDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
