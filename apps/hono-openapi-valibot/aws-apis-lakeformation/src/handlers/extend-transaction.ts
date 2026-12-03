import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(ExtendTransactionResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '484': {
        description: 'TransactionCommittedException',
        content: { 'application/json': { schema: resolver(TransactionCommittedExceptionSchema) } },
      },
      '485': {
        description: 'TransactionCanceledException',
        content: { 'application/json': { schema: resolver(TransactionCanceledExceptionSchema) } },
      },
      '486': {
        description: 'TransactionCommitInProgressException',
        content: {
          'application/json': { schema: resolver(TransactionCommitInProgressExceptionSchema) },
        },
      },
    },
  }),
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
  validator(
    'json',
    v.partial(
      v.object({
        TransactionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\p{L}\p{N}\p{P}]*/u),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The transaction to extend.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
