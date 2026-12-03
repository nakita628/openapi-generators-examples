import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101DescribeTagsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeTagsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeTags',
  postXAmzTargetAWSPoseidonServiceV20151101DescribeTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
