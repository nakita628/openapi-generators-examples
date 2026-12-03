import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate',
    postXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
