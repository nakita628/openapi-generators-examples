import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDescribeAgentHandler } from '../routes'

export const xAmzTargetFmrsServiceDescribeAgentHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeAgent',
  postXAmzTargetFmrsServiceDescribeAgentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
