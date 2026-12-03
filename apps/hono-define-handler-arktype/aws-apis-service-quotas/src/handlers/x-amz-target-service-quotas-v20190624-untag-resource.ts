import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624UntagResourceHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.UntagResource',
  postXAmzTargetServiceQuotasV20190624UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
