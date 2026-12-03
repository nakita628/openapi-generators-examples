import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartContinuousExportRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101StartContinuousExportHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport',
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
      'x-amz-target': v.literal('AWSPoseidonService_V2015_11_01.StartContinuousExport'),
    }),
  ),
  sValidator('json', StartContinuousExportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
