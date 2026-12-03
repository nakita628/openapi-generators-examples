import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StringSchema,
  ServiceUpdateStatusSchema,
  TStampSchema,
  UpdateActionStatusSchema,
} from '../components'

export const actionDescribeUpdateActionsHandler = new Hono()
  .get(
    '/#Action=DescribeUpdateActions',
    sValidator(
      'query',
      z.object({
        ServiceUpdateName: z.string().exactOptional(),
        ReplicationGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).max(20),
          )
          .exactOptional(),
        CacheClusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).max(20),
          )
          .exactOptional(),
        Engine: z.string().exactOptional(),
        ServiceUpdateStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ServiceUpdateStatusSchema).max(3),
          )
          .exactOptional(),
        ServiceUpdateTimeRange: z
          .object({
            StartTime: z
              .intersection(
                TStampSchema,
                z.any().meta({ description: 'The start time of the time range filter' }),
              )
              .exactOptional(),
            EndTime: z
              .intersection(
                TStampSchema,
                z.any().meta({ description: 'The end time of the time range filter' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Filters update actions from the service updates that are in available status during the time range.',
          })
          .exactOptional(),
        UpdateActionStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UpdateActionStatusSchema).max(9),
          )
          .exactOptional(),
        ShowNodeLevelUpdateStatus: z.stringbool().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUpdateActions'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=DescribeUpdateActions',
    sValidator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUpdateActions'),
        Version: z.literal('2015-02-02'),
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
