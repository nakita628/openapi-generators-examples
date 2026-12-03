import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624ListServiceQuotasHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624ListServiceQuotasHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas',
  postXAmzTargetServiceQuotasV20190624ListServiceQuotasHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
