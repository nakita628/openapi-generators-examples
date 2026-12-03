import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RejectDomainTransferFromAnotherAwsAccountRequestSchema } from '../components'

export const xAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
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
        'x-amz-target': z.literal(
          'Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
        ),
      }),
    ),
    sValidator('json', RejectDomainTransferFromAnotherAwsAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
