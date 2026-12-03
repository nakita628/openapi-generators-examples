import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OpsWorks_20130218.DescribeOperatingSystems'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
