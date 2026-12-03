import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCreatePatchBaselineHandler } from '../routes'

export const xAmzTargetAmazonSsmCreatePatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreatePatchBaseline',
  postXAmzTargetAmazonSSMCreatePatchBaselineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
