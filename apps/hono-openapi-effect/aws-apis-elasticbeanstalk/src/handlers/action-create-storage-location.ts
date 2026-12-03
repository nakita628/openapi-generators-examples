import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InsufficientPrivilegesExceptionSchema,
  TooManyBucketsExceptionSchema,
  CreateStorageLocationResultMessageSchema,
  S3SubscriptionRequiredExceptionSchema,
} from '../components'

export const actionCreateStorageLocationHandler = new Hono()
  .get(
    '/#Action=CreateStorageLocation',
    describeRoute({
      operationId: 'GET_CreateStorageLocation',
      description:
        'Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateStorageLocationResultMessageSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyBucketsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyBucketsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'S3SubscriptionRequiredException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(S3SubscriptionRequiredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateStorageLocation'),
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
    '/#Action=CreateStorageLocation',
    describeRoute({
      operationId: 'POST_CreateStorageLocation',
      description:
        'Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateStorageLocationResultMessageSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyBucketsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyBucketsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'S3SubscriptionRequiredException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(S3SubscriptionRequiredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateStorageLocation'),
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
