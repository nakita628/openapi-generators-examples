import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeEffectivePatchesForPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline',
  postXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
