import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  ConcurrentModificationExceptionSchema,
  CancelTransactionResponseSchema,
  TransactionCommittedExceptionSchema,
  TransactionCommitInProgressExceptionSchema,
} from '../components'

export const cancelTransactionHandler = new Hono().post(
  '/CancelTransaction',
  describeRoute({
    operationId: 'CancelTransaction',
    description:
      'Attempts to cancel the specified transaction. Returns an exception if the transaction was previously committed.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CancelTransactionResponseSchema) } },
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
        description: 'TransactionCommitInProgressException',
        content: {
          'application/json': { schema: resolver(TransactionCommitInProgressExceptionSchema) },
        },
      },
      '486': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
    },
  }),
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
  validator(
    'json',
    type({
      TransactionId: type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction to cancel.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
