import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetParameterHistoryHandler } from '../routes'

export const xAmzTargetAmazonSsmGetParameterHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParameterHistory',
  postXAmzTargetAmazonSSMGetParameterHistoryHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
