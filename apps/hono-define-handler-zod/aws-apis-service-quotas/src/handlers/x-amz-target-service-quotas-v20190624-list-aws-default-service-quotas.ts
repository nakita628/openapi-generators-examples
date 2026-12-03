import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624ListAwsDefaultServiceQuotasHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas',
  postXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
