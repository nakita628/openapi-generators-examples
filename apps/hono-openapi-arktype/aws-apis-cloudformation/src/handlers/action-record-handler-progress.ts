import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/xml': { schema: resolver(RecordHandlerProgressOutputSchema) } },
        },
        '480': {
          description: 'InvalidStateTransitionException',
          content: { 'text/xml': { schema: resolver(InvalidStateTransitionExceptionSchema) } },
        },
        '481': {
          description: 'OperationStatusCheckFailedException',
          content: { 'text/xml': { schema: resolver(OperationStatusCheckFailedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        BearerToken: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        OperationStatus: "'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'",
        'CurrentOperationStatus?': "'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'",
        'StatusMessage?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'ErrorCode?': type.enumerated(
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
        ),
        'ResourceModel?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: "'RecordHandlerProgress'",
        Version: "'2010-05-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
          content: { 'text/xml': { schema: resolver(RecordHandlerProgressOutputSchema) } },
        },
        '480': {
          description: 'InvalidStateTransitionException',
          content: { 'text/xml': { schema: resolver(InvalidStateTransitionExceptionSchema) } },
        },
        '481': {
          description: 'OperationStatusCheckFailedException',
          content: { 'text/xml': { schema: resolver(OperationStatusCheckFailedExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'RecordHandlerProgress'", Version: "'2010-05-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
