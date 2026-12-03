import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApplyEnvironmentManagedActionResultSchema,
  ElasticBeanstalkServiceExceptionSchema,
  ManagedActionInvalidStateExceptionSchema,
} from '../components'

export const actionApplyEnvironmentManagedActionHandler = new Hono()
  .get(
    '/#Action=ApplyEnvironmentManagedAction',
    describeRoute({
      operationId: 'GET_ApplyEnvironmentManagedAction',
      description:
        'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApplyEnvironmentManagedActionResultSchema),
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
        '481': {
          description: 'ManagedActionInvalidStateException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedActionInvalidStateExceptionSchema)),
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
          ActionId: Schema.String,
          Action: Schema.Literal('ApplyEnvironmentManagedAction'),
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
    '/#Action=ApplyEnvironmentManagedAction',
    describeRoute({
      operationId: 'POST_ApplyEnvironmentManagedAction',
      description:
        'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApplyEnvironmentManagedActionResultSchema),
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
        '481': {
          description: 'ManagedActionInvalidStateException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ManagedActionInvalidStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ApplyEnvironmentManagedAction'),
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
