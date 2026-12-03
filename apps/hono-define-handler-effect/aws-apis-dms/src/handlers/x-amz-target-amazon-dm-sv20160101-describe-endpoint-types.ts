import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeEndpointTypesHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeEndpointTypesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
  postXAmzTargetAmazonDMSv20160101DescribeEndpointTypesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
