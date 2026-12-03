import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListPermissionSetsProvisionedToAccountRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceListPermissionSetsProvisionedToAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('SWBExternalService.ListPermissionSetsProvisionedToAccount'),
      }),
    ),
    sValidator('json', ListPermissionSetsProvisionedToAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
