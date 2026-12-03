import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetPatchBaselineHandler } from '../routes'

export const xAmzTargetAmazonSsmGetPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetPatchBaseline',
  postXAmzTargetAmazonSSMGetPatchBaselineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
