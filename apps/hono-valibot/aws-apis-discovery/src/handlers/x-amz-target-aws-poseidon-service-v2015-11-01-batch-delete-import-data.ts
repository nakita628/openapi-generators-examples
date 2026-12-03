import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BatchDeleteImportDataRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101BatchDeleteImportDataHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData',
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
      'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.BatchDeleteImportData'),
    }),
  ),
  sValidator('json', BatchDeleteImportDataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
