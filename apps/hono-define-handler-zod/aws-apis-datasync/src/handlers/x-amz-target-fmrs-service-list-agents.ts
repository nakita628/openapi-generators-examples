import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceListAgentsHandler } from '../routes'

export const xAmzTargetFmrsServiceListAgentsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.ListAgents',
  postXAmzTargetFmrsServiceListAgentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
