import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceListResourceEvaluationsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceListResourceEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListResourceEvaluations',
  postXAmzTargetStarlingDoveServiceListResourceEvaluationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
