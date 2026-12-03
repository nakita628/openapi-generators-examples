import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidResourceExceptionSchema,
  DescribeJobResultSchema,
  DescribeJobRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob',
  describeRoute({
    operationId: 'DescribeJob',
    description:
      'Returns information about a specific job including shipping information, job status, and other important metadata. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeJobResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSIESnowballJobManagementService.DescribeJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
