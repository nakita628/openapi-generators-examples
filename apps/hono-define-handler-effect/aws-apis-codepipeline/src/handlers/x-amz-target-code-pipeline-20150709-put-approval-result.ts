import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709PutApprovalResultHandler } from '../routes'

export const xAmzTargetCodePipeline20150709PutApprovalResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutApprovalResult',
  postXAmzTargetCodePipeline20150709PutApprovalResultHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
