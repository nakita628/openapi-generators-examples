import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListExecutionsRequestSchema } from '../components'

export const xAmzTargetTransferServiceListExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListExecutions',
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
      'x-amz-target': v.literal('TransferService.ListExecutions'),
    }),
  ),
  sValidator('json', ListExecutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
