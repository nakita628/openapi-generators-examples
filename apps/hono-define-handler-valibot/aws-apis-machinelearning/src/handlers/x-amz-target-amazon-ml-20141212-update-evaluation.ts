import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212UpdateEvaluationHandler } from '../routes'

export const xAmzTargetAmazonMl20141212UpdateEvaluationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.UpdateEvaluation',
  postXAmzTargetAmazonML20141212UpdateEvaluationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
