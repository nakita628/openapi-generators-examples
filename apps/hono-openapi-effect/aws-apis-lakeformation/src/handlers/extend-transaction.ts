import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  TransactionCommittedExceptionSchema,
  TransactionCommitInProgressExceptionSchema,
  TransactionCanceledExceptionSchema,
  ExtendTransactionResponseSchema,
} from '../components'

export const extendTransactionHandler = new Hono().post(
  '/ExtendTransaction',
  describeRoute({
    operationId: 'ExtendTransaction',
    description:
      '<p>Indicates to the service that the specified transaction is still active and should not be treated as idle and aborted.</p> <p>Write transactions that remain idle for a long period are automatically aborted unless explicitly extended.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExtendTransactionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationTimeoutExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TransactionCommittedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransactionCommittedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'TransactionCanceledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransactionCanceledExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'TransactionCommitInProgressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransactionCommitInProgressExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        TransactionId: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[\p{L}\p{N}\p{P}]*/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The transaction to extend.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
