import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListDevEndpointsRequestSchema } from '../components'

export const xAmzTargetAwsGlueListDevEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListDevEndpoints',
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
      'x-amz-target': v.literal('AWSGlue.ListDevEndpoints'),
    }),
  ),
  sValidator('json', ListDevEndpointsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
