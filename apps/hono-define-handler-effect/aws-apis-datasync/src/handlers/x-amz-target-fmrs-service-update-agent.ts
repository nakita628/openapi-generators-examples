import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceUpdateAgentHandler } from '../routes'

export const xAmzTargetFmrsServiceUpdateAgentHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateAgent',
  postXAmzTargetFmrsServiceUpdateAgentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
