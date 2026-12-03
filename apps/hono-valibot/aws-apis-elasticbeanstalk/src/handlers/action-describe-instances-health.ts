import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InstancesHealthAttributeSchema } from '../components'

export const actionDescribeInstancesHealthHandler = new Hono()
  .get(
    '/#Action=DescribeInstancesHealth',
    sValidator(
      'query',
      v.object({
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        EnvironmentId: v.optional(v.string()),
        AttributeNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(InstancesHealthAttributeSchema),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        Action: v.literal('DescribeInstancesHealth'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeInstancesHealth',
    sValidator(
      'query',
      v.object({ Action: v.literal('DescribeInstancesHealth'), Version: v.literal('2010-12-01') }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
