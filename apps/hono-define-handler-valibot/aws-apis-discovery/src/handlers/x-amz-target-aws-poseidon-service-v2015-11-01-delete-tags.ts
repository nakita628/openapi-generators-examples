import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101DeleteTagsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101DeleteTagsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags',
  postXAmzTargetAWSPoseidonServiceV20151101DeleteTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
