import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidResourceExceptionSchema,
  DescribeClusterResultSchema,
  DescribeClusterRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster',
  describeRoute({
    operationId: 'DescribeCluster',
    description:
      'Returns information about a specific cluster including shipping information, cluster status, and other important metadata.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeClusterResultSchema)),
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
        'x-amz-target': Schema.Literal('AWSIESnowballJobManagementService.DescribeCluster'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeClusterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
