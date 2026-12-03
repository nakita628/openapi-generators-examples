import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDescribeStreamProcessorHandler } from '../routes'

export const xAmzTargetRekognitionServiceDescribeStreamProcessorHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DescribeStreamProcessor',
  postXAmzTargetRekognitionServiceDescribeStreamProcessorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
