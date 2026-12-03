import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDescribeCollectionHandler } from '../routes'

export const xAmzTargetRekognitionServiceDescribeCollectionHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DescribeCollection',
  postXAmzTargetRekognitionServiceDescribeCollectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
