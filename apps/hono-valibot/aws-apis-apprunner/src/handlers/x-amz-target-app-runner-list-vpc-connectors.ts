import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListVpcConnectorsRequestSchema } from '../components'

export const xAmzTargetAppRunnerListVpcConnectorsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListVpcConnectors',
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
      'x-amz-target': v.literal('AppRunner.ListVpcConnectors'),
    }),
  ),
  sValidator('json', ListVpcConnectorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
