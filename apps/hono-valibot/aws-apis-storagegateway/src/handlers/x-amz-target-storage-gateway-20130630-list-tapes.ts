import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListTapesInputSchema } from '../components'

export const xAmzTargetStorageGateway20130630ListTapesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListTapes',
  sValidator('query', v.partial(v.object({ Limit: v.string(), Marker: v.string() }))),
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
      'x-amz-target': v.literal('StorageGateway_20130630.ListTapes'),
    }),
  ),
  sValidator('json', ListTapesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
