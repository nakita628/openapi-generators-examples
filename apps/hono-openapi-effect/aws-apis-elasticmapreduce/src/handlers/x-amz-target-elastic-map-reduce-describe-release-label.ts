import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  DescribeReleaseLabelOutputSchema,
  DescribeReleaseLabelInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceDescribeReleaseLabelHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel',
  describeRoute({
    operationId: 'DescribeReleaseLabel',
    description:
      'Provides EMR release label details, such as releases available the region where the API request is run, and the available applications for a specific EMR release label. Can also list EMR release versions that support a specified version of Spark.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeReleaseLabelOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
        'x-amz-target': Schema.Literal('ElasticMapReduce.DescribeReleaseLabel'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeReleaseLabelInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
