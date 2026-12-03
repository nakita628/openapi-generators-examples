import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateDataSourceFromRedshiftInputSchema } from '../components'

export const xAmzTargetAmazonMl20141212CreateDataSourceFromRedshiftHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift',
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
      'x-amz-target': v.literal('AmazonML_20141212.CreateDataSourceFromRedshift'),
    }),
  ),
  sValidator('json', CreateDataSourceFromRedshiftInputSchema),
  (c) => { throw new Error('Not implemented') },
)
