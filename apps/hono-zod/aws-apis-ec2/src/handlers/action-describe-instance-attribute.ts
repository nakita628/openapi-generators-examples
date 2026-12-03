import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionDescribeInstanceAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceAttribute',
    sValidator(
      'query',
      z.object({
        Attribute: z.enum([
          'instanceType',
          'kernel',
          'ramdisk',
          'userData',
          'disableApiTermination',
          'instanceInitiatedShutdownBehavior',
          'rootDeviceName',
          'blockDeviceMapping',
          'productCodes',
          'sourceDestCheck',
          'groupSet',
          'ebsOptimized',
          'sriovNetSupport',
          'enaSupport',
          'enclaveOptions',
          'disableApiStop',
        ]),
        DryRun: z.stringbool().exactOptional(),
        InstanceId: z.string(),
        Action: z.literal('DescribeInstanceAttribute'),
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
    '/#Action=DescribeInstanceAttribute',
    sValidator(
      'query',
      z.object({
        Action: z.literal('DescribeInstanceAttribute'),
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
