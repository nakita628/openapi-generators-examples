import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InsufficientPrivilegesExceptionSchema,
  ElasticBeanstalkServiceExceptionSchema,
  OperationInProgressExceptionSchema,
  DeletePlatformVersionResultSchema,
  PlatformVersionStillReferencedExceptionSchema,
} from '../components'

export const actionDeletePlatformVersionHandler = new Hono()
  .get(
    '/#Action=DeletePlatformVersion',
    describeRoute({
      operationId: 'GET_DeletePlatformVersion',
      description: 'Deletes the specified version of a custom platform.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DeletePlatformVersionResultSchema)),
            },
          },
        },
        '480': {
          description: 'OperationInProgressException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationInProgressExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ElasticBeanstalkServiceException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ElasticBeanstalkServiceExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'PlatformVersionStillReferencedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(PlatformVersionStillReferencedExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PlatformArn: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DeletePlatformVersion'),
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
    '/#Action=DeletePlatformVersion',
    describeRoute({
      operationId: 'POST_DeletePlatformVersion',
      description: 'Deletes the specified version of a custom platform.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DeletePlatformVersionResultSchema)),
            },
          },
        },
        '480': {
          description: 'OperationInProgressException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationInProgressExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ElasticBeanstalkServiceException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ElasticBeanstalkServiceExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'PlatformVersionStillReferencedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(PlatformVersionStillReferencedExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeletePlatformVersion'),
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
