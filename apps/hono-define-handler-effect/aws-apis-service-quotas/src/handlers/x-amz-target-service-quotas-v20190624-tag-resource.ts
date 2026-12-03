import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624TagResourceHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.TagResource',
  postXAmzTargetServiceQuotasV20190624TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
