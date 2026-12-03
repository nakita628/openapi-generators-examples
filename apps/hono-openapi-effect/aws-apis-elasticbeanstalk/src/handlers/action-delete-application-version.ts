import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  InsufficientPrivilegesExceptionSchema,
  S3LocationNotInServiceRegionExceptionSchema,
  OperationInProgressExceptionSchema,
  SourceBundleDeletionExceptionSchema,
} from '../components'

export const actionDeleteApplicationVersionHandler = new Hono()
  .get(
    '/#Action=DeleteApplicationVersion',
    describeRoute({
      operationId: 'GET_DeleteApplicationVersion',
      description:
        '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'SourceBundleDeletionException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SourceBundleDeletionExceptionSchema)),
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
          description: 'OperationInProgressException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationInProgressExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'S3LocationNotInServiceRegionException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(S3LocationNotInServiceRegionExceptionSchema),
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
          ApplicationName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          VersionLabel: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          DeleteSourceBundle: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          Action: Schema.Literal('DeleteApplicationVersion'),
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
    '/#Action=DeleteApplicationVersion',
    describeRoute({
      operationId: 'POST_DeleteApplicationVersion',
      description:
        '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'SourceBundleDeletionException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SourceBundleDeletionExceptionSchema)),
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
          description: 'OperationInProgressException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationInProgressExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'S3LocationNotInServiceRegionException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(S3LocationNotInServiceRegionExceptionSchema),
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
          Action: Schema.Literal('DeleteApplicationVersion'),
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
