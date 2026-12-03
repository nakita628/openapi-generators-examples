import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
    postXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
