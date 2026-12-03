import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceStartConfigRulesEvaluationHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceStartConfigRulesEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation',
  postXAmzTargetStarlingDoveServiceStartConfigRulesEvaluationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
