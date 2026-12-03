import { Hono } from 'hono'
import { postXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaHandler } from '../routes'

export const xAmzTargetServiceQuotasV20190624GetAwsDefaultServiceQuotaHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota',
  postXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
