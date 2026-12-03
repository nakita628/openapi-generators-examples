import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema } from '../components'

export const xAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate',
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
        'x-amz-target': "'ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate'",
      }),
    ),
    sValidator('json', DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
