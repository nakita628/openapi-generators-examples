import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange',
    postXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
