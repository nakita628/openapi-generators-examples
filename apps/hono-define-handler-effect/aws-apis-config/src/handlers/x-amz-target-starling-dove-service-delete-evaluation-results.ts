import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteEvaluationResultsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteEvaluationResultsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults',
  postXAmzTargetStarlingDoveServiceDeleteEvaluationResultsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
