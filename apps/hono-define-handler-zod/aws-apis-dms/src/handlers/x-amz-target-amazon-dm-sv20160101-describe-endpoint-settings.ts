import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeEndpointSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings',
  postXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
