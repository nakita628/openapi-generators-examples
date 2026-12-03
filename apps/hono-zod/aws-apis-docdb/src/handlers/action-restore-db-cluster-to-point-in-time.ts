import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, StringSchema } from '../components'

export const actionRestoreDbClusterToPointInTimeHandler = new Hono()
  .get(
    '/#Action=RestoreDBClusterToPointInTime',
    sValidator(
      'query',
      z.object({
        DBClusterIdentifier: z.string(),
        RestoreType: z.string().exactOptional(),
        SourceDBClusterIdentifier: z.string(),
        RestoreToTime: z.iso.datetime({ offset: true }).exactOptional(),
        UseLatestRestorableTime: z.stringbool().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        Action: z.literal('RestoreDBClusterToPointInTime'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=RestoreDBClusterToPointInTime',
    sValidator(
      'query',
      z.object({
        Action: z.literal('RestoreDBClusterToPointInTime'),
        Version: z.literal('2014-10-31'),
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
