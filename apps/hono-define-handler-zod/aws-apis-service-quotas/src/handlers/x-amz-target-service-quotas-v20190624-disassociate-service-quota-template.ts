import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
    postXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
