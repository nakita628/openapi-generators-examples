import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaTerminateSessionHandler } from '../routes'

export const xAmzTargetAmazonAthenaTerminateSessionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.TerminateSession',
  postXAmzTargetAmazonAthenaTerminateSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
