import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaBatchGetNamedQueryHandler } from '../routes'

export const xAmzTargetAmazonAthenaBatchGetNamedQueryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.BatchGetNamedQuery',
  postXAmzTargetAmazonAthenaBatchGetNamedQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
