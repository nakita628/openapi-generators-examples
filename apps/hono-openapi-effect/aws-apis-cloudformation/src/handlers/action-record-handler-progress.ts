import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RecordHandlerProgressOutputSchema,
  InvalidStateTransitionExceptionSchema,
  OperationStatusCheckFailedExceptionSchema,
} from '../components'

export const actionRecordHandlerProgressHandler = new Hono()
  .get(
    '/#Action=RecordHandlerProgress',
    describeRoute({
      operationId: 'GET_RecordHandlerProgress',
      description:
        '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RecordHandlerProgressOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidStateTransitionException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidStateTransitionExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationStatusCheckFailedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(OperationStatusCheckFailedExceptionSchema),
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
          BearerToken: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          OperationStatus: Schema.Literals(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
          CurrentOperationStatus: Schema.optionalKey(
            Schema.Literals(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
          ),
          StatusMessage: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          ErrorCode: Schema.optionalKey(
            Schema.Literals([
              'NotUpdatable',
              'InvalidRequest',
              'AccessDenied',
              'InvalidCredentials',
              'AlreadyExists',
              'NotFound',
              'ResourceConflict',
              'Throttling',
              'ServiceLimitExceeded',
              'NotStabilized',
              'GeneralServiceException',
              'ServiceInternalError',
              'NetworkFailure',
              'InternalFailure',
              'InvalidTypeConfiguration',
              'HandlerInternalFailure',
              'NonCompliant',
              'Unknown',
              'UnsupportedTarget',
            ]),
          ),
          ResourceModel: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ),
          ),
          ClientRequestToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          Action: Schema.Literal('RecordHandlerProgress'),
          Version: Schema.Literal('2010-05-15'),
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
    '/#Action=RecordHandlerProgress',
    describeRoute({
      operationId: 'POST_RecordHandlerProgress',
      description:
        '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RecordHandlerProgressOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidStateTransitionException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidStateTransitionExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationStatusCheckFailedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(OperationStatusCheckFailedExceptionSchema),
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
          Action: Schema.Literal('RecordHandlerProgress'),
          Version: Schema.Literal('2010-05-15'),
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
