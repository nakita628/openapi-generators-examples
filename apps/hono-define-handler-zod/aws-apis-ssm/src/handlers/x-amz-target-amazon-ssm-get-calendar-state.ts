import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetCalendarStateHandler } from '../routes'

export const xAmzTargetAmazonSsmGetCalendarStateHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetCalendarState',
  postXAmzTargetAmazonSSMGetCalendarStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
