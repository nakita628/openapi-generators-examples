import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDescribeProjectsHandler } from '../routes'

export const xAmzTargetRekognitionServiceDescribeProjectsHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DescribeProjects',
  postXAmzTargetRekognitionServiceDescribeProjectsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
