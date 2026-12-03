import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease',
  postXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
