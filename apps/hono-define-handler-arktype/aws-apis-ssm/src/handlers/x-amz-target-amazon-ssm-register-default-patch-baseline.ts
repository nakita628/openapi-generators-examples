import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMRegisterDefaultPatchBaselineHandler } from '../routes'

export const xAmzTargetAmazonSsmRegisterDefaultPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline',
  postXAmzTargetAmazonSSMRegisterDefaultPatchBaselineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
