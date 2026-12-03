import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeConfigurationRecordersRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConfigurationRecordersHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders',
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
      'x-amz-target': v.literal('StarlingDoveService.DescribeConfigurationRecorders'),
    }),
  ),
  sValidator('json', DescribeConfigurationRecordersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
