import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeAgentsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents',
  postXAmzTargetAWSPoseidonServiceV20151101DescribeAgentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
