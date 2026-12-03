import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate',
    postXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
