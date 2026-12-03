import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupHandler } from '../routes'

export const xAmzTargetAmazonSsmRegisterPatchBaselineForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterPatchBaselineForPatchGroup',
  postXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
