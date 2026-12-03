import { Hono } from 'hono'
import { postXAmzTargetCodePipeline20150709ListActionTypesHandler } from '../routes'

export const xAmzTargetCodePipeline20150709ListActionTypesHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
  postXAmzTargetCodePipeline20150709ListActionTypesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
