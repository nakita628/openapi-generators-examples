import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      TransactionId: z
        .string()
        .regex(/[\p{L}\p{N}\p{P}]*/u)
        .min(1)
        .max(255)
        .meta({ description: 'The transaction to extend.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
