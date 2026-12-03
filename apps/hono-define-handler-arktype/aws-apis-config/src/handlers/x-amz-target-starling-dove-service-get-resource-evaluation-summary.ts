import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary',
  postXAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
