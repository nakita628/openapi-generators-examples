import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListContainersInputSchema } from '../components'

export const xAmzTargetMediaStore20170901ListContainersHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.ListContainers',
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
      'x-amz-target': v.literal('MediaStore_20170901.ListContainers'),
    }),
  ),
  sValidator('json', ListContainersInputSchema),
  (c) => { throw new Error('Not implemented') },
)
