import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709PutJobSuccessResultHandler } from '../routes'

export const xAmzTargetCodePipeline20150709PutJobSuccessResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult',
  postXAmzTargetCodePipeline20150709PutJobSuccessResultHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
