import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624ListTagsForResourceHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource',
  postXAmzTargetServiceQuotasV20190624ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
