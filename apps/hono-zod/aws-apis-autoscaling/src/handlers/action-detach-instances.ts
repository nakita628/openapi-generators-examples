import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { XmlStringMaxLen19Schema } from '../components'

export const actionDetachInstancesHandler = new Hono()
  .get(
    '/#Action=DetachInstances',
    sValidator(
      'query',
      z.object({
        InstanceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(XmlStringMaxLen19Schema),
          )
          .exactOptional(),
        AutoScalingGroupName: z.string().min(1).max(255),
        ShouldDecrementDesiredCapacity: z.stringbool(),
        Action: z.literal('DetachInstances'),
        Version: z.literal('2011-01-01'),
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
    '/#Action=DetachInstances',
    sValidator(
      'query',
      z.object({ Action: z.literal('DetachInstances'), Version: z.literal('2011-01-01') }),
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
