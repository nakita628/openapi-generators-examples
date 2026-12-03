import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RecordHandlerProgressOutputSchema,
  InvalidStateTransitionExceptionSchema,
  OperationStatusCheckFailedExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'text/xml': { schema: resolver(toStandardSchemaV1(RecordHandlerProgressOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidStateTransitionException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidStateTransitionExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationStatusCheckFailedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationStatusCheckFailedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          BearerToken: Type.String({ minLength: 1, maxLength: 128 }),
          OperationStatus: Type.Union([
            Type.Literal('PENDING'),
            Type.Literal('IN_PROGRESS'),
            Type.Literal('SUCCESS'),
            Type.Literal('FAILED'),
          ]),
          CurrentOperationStatus: Type.Optional(
            Type.Union([
              Type.Literal('PENDING'),
              Type.Literal('IN_PROGRESS'),
              Type.Literal('SUCCESS'),
              Type.Literal('FAILED'),
            ]),
          ),
          StatusMessage: Type.Optional(Type.String({ maxLength: 1024 })),
          ErrorCode: Type.Optional(
            Type.Union([
              Type.Literal('NotUpdatable'),
              Type.Literal('InvalidRequest'),
              Type.Literal('AccessDenied'),
              Type.Literal('InvalidCredentials'),
              Type.Literal('AlreadyExists'),
              Type.Literal('NotFound'),
              Type.Literal('ResourceConflict'),
              Type.Literal('Throttling'),
              Type.Literal('ServiceLimitExceeded'),
              Type.Literal('NotStabilized'),
              Type.Literal('GeneralServiceException'),
              Type.Literal('ServiceInternalError'),
              Type.Literal('NetworkFailure'),
              Type.Literal('InternalFailure'),
              Type.Literal('InvalidTypeConfiguration'),
              Type.Literal('HandlerInternalFailure'),
              Type.Literal('NonCompliant'),
              Type.Literal('Unknown'),
              Type.Literal('UnsupportedTarget'),
            ]),
          ),
          ResourceModel: Type.Optional(Type.String({ minLength: 1, maxLength: 16384 })),
          ClientRequestToken: Type.Optional(
            Type.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
          ),
          Action: Type.Literal('RecordHandlerProgress'),
          Version: Type.Literal('2010-05-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
            'text/xml': { schema: resolver(toStandardSchemaV1(RecordHandlerProgressOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidStateTransitionException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidStateTransitionExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationStatusCheckFailedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationStatusCheckFailedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('RecordHandlerProgress'),
          Version: Type.Literal('2010-05-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
