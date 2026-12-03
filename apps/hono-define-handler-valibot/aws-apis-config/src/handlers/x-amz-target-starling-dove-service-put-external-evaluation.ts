import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutExternalEvaluationHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutExternalEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutExternalEvaluation',
  postXAmzTargetStarlingDoveServicePutExternalEvaluationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
