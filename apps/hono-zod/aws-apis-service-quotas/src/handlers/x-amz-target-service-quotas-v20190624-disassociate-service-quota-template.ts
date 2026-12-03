import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DisassociateServiceQuotaTemplateRequestSchema } from '../components'

export const xAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('ServiceQuotasV20190624.DisassociateServiceQuotaTemplate'),
      }),
    ),
    sValidator('json', DisassociateServiceQuotaTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
