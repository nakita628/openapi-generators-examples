import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709PutJobFailureResultHandler } from '../routes'

export const xAmzTargetCodePipeline20150709PutJobFailureResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult',
  postXAmzTargetCodePipeline20150709PutJobFailureResultHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
