import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  ConcurrentModificationExceptionSchema,
  TransactionCommittedExceptionSchema,
  TransactionCommitInProgressExceptionSchema,
  TransactionCanceledExceptionSchema,
  ResourceNotReadyExceptionSchema,
  UpdateTableObjectsResponseSchema,
  WriteOperationSchema,
} from '../components'

export const updateTableObjectsHandler = new Hono().post(
  '/UpdateTableObjects',
  describeRoute({
    operationId: 'UpdateTableObjects',
    description:
      'Updates the manifest of Amazon S3 objects that make up the specified governed table.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateTableObjectsResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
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
      '487': {
        description: 'ResourceNotReadyException',
        content: { 'application/json': { schema: resolver(ResourceNotReadyExceptionSchema) } },
      },
      '488': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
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
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
        })
        .exactOptional(),
      DatabaseName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The database containing the governed table to update.' }),
      TableName: z.string().min(1).max(255).meta({ description: 'The governed table to update.' }),
      TransactionId: z
        .string()
        .regex(/[\p{L}\p{N}\p{P}]*/u)
        .min(1)
        .max(255)
        .meta({ description: 'The transaction at which to do the write.' })
        .exactOptional(),
      WriteOperations: z
        .array(WriteOperationSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
