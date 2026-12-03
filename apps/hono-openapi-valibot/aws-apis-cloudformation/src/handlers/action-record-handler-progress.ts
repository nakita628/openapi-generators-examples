import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        BearerToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        OperationStatus: v.picklist(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
        CurrentOperationStatus: v.optional(
          v.picklist(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
        ),
        StatusMessage: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        ErrorCode: v.optional(
          v.picklist([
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
        ResourceModel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('RecordHandlerProgress'),
        Version: v.literal('2010-05-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
      v.object({ Action: v.literal('RecordHandlerProgress'), Version: v.literal('2010-05-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
