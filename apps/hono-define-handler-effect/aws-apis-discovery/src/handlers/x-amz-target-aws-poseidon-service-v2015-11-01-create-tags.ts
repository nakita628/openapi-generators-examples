import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101CreateTagsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101CreateTagsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags',
  postXAmzTargetAWSPoseidonServiceV20151101CreateTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
