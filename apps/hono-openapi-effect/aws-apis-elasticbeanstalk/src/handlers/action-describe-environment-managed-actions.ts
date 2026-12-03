import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ElasticBeanstalkServiceExceptionSchema,
  DescribeEnvironmentManagedActionsResultSchema,
} from '../components'

export const actionDescribeEnvironmentManagedActionsHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentManagedActions',
    describeRoute({
      operationId: 'GET_DescribeEnvironmentManagedActions',
      description: "Lists an environment's upcoming and in-progress managed actions.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeEnvironmentManagedActionsResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ElasticBeanstalkServiceException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ElasticBeanstalkServiceExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EnvironmentName: Schema.optionalKey(Schema.String),
          EnvironmentId: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(
            Schema.Literals(['Scheduled', 'Pending', 'Running', 'Unknown']),
          ),
          Action: Schema.Literal('DescribeEnvironmentManagedActions'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeEnvironmentManagedActions',
    describeRoute({
      operationId: 'POST_DescribeEnvironmentManagedActions',
      description: "Lists an environment's upcoming and in-progress managed actions.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeEnvironmentManagedActionsResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ElasticBeanstalkServiceException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ElasticBeanstalkServiceExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeEnvironmentManagedActions'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
