import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceCreateAgentHandler } from '../routes'

export const xAmzTargetFmrsServiceCreateAgentHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateAgent',
  postXAmzTargetFmrsServiceCreateAgentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
