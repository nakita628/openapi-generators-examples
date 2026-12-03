import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate',
  postXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
