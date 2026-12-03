import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListDatasetsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListDatasetsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListDatasets',
  postXAmzTargetAmazonPersonalizeListDatasetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
