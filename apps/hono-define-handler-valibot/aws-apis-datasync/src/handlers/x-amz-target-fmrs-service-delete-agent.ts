import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDeleteAgentHandler } from '../routes'

export const xAmzTargetFmrsServiceDeleteAgentHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DeleteAgent',
  postXAmzTargetFmrsServiceDeleteAgentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
