import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionDescribeEventsHandler = new Hono()
  .get(
    '/#Action=DescribeEvents',
    sValidator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100).exactOptional(),
        VersionLabel: z.string().min(1).max(100).exactOptional(),
        TemplateName: z.string().min(1).max(100).exactOptional(),
        EnvironmentId: z.string().exactOptional(),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        PlatformArn: z.string().exactOptional(),
        RequestId: z.string().exactOptional(),
        Severity: z.enum(['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL']).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeEvents'),
        Version: z.literal('2010-12-01'),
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
    '/#Action=DescribeEvents',
    sValidator(
      'query',
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeEvents'),
        Version: z.literal('2010-12-01'),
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
