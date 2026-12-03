import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribePatchPropertiesHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribePatchPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribePatchProperties',
  postXAmzTargetAmazonSSMDescribePatchPropertiesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
