import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212GetEvaluationHandler } from '../routes'

export const xAmzTargetAmazonMl20141212GetEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.GetEvaluation',
  postXAmzTargetAmazonML20141212GetEvaluationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
