import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeOperatingSystems'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
