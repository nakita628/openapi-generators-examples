import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624GetServiceQuotaHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624GetServiceQuotaHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota',
  postXAmzTargetServiceQuotasV20190624GetServiceQuotaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
