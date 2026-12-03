import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDescribeProjectVersionsHandler } from '../routes'

export const xAmzTargetRekognitionServiceDescribeProjectVersionsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DescribeProjectVersions',
  postXAmzTargetRekognitionServiceDescribeProjectVersionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
