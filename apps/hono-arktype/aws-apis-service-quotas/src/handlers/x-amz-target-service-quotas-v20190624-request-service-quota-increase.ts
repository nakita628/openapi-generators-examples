import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RequestServiceQuotaIncreaseRequestSchema } from '../components'

export const xAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseHandler = new Hono().post(
  '/#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ServiceQuotasV20190624.RequestServiceQuotaIncrease'",
    }),
  ),
  sValidator('json', RequestServiceQuotaIncreaseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
