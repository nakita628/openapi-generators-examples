import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DescribeOperatingSystemsResponseSchema } from '../components'

export const xAmzTargetOpsWorks20130218DescribeOperatingSystemsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems',
  describeRoute({
    operationId: 'DescribeOperatingSystems',
    description: 'Describes the operating systems that are supported by AWS OpsWorks Stacks.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeOperatingSystemsResponseSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('OpsWorks_20130218.DescribeOperatingSystems'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
