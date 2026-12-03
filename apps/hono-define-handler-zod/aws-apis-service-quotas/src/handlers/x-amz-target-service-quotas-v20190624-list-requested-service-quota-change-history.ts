import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory',
    postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
