import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OptionSpecificationSchema } from '../components'

export const actionDescribeConfigurationOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeConfigurationOptions',
    sValidator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100).exactOptional(),
        TemplateName: z.string().min(1).max(100).exactOptional(),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        SolutionStackName: z.string().exactOptional(),
        PlatformArn: z.string().exactOptional(),
        Options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(OptionSpecificationSchema),
          )
          .exactOptional(),
        Action: z.literal('DescribeConfigurationOptions'),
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
    '/#Action=DescribeConfigurationOptions',
    sValidator(
      'query',
      z.object({
        Action: z.literal('DescribeConfigurationOptions'),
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
