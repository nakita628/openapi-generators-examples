import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624ListServicesHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624ListServicesHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.ListServices',
  postXAmzTargetServiceQuotasV20190624ListServicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
