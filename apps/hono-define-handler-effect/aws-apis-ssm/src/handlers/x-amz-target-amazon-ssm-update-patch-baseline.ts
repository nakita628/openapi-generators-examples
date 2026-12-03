import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdatePatchBaselineHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdatePatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdatePatchBaseline',
  postXAmzTargetAmazonSSMUpdatePatchBaselineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
