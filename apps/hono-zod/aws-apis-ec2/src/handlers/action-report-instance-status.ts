import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InstanceIdSchema, ReportInstanceReasonCodesSchema } from '../components'

export const actionReportInstanceStatusHandler = new Hono()
  .get(
    '/#Action=ReportInstanceStatus',
    sValidator(
      'query',
      z.object({
        Description: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        InstanceId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(InstanceIdSchema, z.any())),
        ),
        ReasonCode: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ReportInstanceReasonCodesSchema, z.any())),
        ),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        Status: z.enum(['ok', 'impaired']),
        Action: z.literal('ReportInstanceStatus'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ReportInstanceStatus',
    sValidator(
      'query',
      z.object({ Action: z.literal('ReportInstanceStatus'), Version: z.literal('2016-11-15') }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
