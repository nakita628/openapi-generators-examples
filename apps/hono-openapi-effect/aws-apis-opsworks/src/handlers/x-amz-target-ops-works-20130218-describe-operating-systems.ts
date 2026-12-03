import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeOperatingSystemsResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('OpsWorks_20130218.DescribeOperatingSystems'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
