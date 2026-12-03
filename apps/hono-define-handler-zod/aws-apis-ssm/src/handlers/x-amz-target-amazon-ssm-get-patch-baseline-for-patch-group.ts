import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupHandler } from '../routes'

export const xAmzTargetAmazonSsmGetPatchBaselineForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup',
  postXAmzTargetAmazonSSMGetPatchBaselineForPatchGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
