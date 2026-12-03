import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DeleteEndpointHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DeleteEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint',
  postXAmzTargetAmazonDMSv20160101DeleteEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
