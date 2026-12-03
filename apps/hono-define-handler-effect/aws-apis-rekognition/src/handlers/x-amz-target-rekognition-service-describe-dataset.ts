import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDescribeDatasetHandler } from '../routes'

export const xAmzTargetRekognitionServiceDescribeDatasetHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DescribeDataset',
  postXAmzTargetRekognitionServiceDescribeDatasetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
