import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupHandler } from '../routes'

export const xAmzTargetAmazonSsmDeregisterPatchBaselineForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
  postXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
