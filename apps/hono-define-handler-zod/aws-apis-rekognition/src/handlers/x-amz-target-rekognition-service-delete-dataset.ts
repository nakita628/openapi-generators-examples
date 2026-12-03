import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDeleteDatasetHandler } from '../routes'

export const xAmzTargetRekognitionServiceDeleteDatasetHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DeleteDataset',
  postXAmzTargetRekognitionServiceDeleteDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
