import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutEvaluationsHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutEvaluationsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutEvaluations',
  postXAmzTargetStarlingDoveServicePutEvaluationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
