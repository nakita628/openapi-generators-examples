import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101CreateEndpointHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101CreateEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint',
  postXAmzTargetAmazonDMSv20160101CreateEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
