import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212DeleteEvaluationHandler } from '../routes'

export const xAmzTargetAmazonMl20141212DeleteEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DeleteEvaluation',
  postXAmzTargetAmazonML20141212DeleteEvaluationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
