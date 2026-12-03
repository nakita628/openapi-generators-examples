import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate',
    postXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
