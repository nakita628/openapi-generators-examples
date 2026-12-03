import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212CreateEvaluationHandler } from '../routes'

export const xAmzTargetAmazonMl20141212CreateEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.CreateEvaluation',
  postXAmzTargetAmazonML20141212CreateEvaluationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
