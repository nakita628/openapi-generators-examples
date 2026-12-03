import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetDefaultPatchBaselineHandler } from '../routes'

export const xAmzTargetAmazonSsmGetDefaultPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline',
  postXAmzTargetAmazonSSMGetDefaultPatchBaselineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
