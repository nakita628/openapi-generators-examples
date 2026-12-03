import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeletePatchBaselineHandler } from '../routes'

export const xAmzTargetAmazonSsmDeletePatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeletePatchBaseline',
  postXAmzTargetAmazonSSMDeletePatchBaselineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
