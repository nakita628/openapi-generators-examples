import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101ModifyEndpointHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101ModifyEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint',
  postXAmzTargetAmazonDMSv20160101ModifyEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
