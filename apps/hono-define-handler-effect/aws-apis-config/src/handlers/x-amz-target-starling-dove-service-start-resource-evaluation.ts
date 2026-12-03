import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceStartResourceEvaluationHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceStartResourceEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.StartResourceEvaluation',
  postXAmzTargetStarlingDoveServiceStartResourceEvaluationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
