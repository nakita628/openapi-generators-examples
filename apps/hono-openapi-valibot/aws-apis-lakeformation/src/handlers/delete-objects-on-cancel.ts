import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  ConcurrentModificationExceptionSchema,
  TransactionCommittedExceptionSchema,
  TransactionCanceledExceptionSchema,
  DeleteObjectsOnCancelResponseSchema,
  VirtualObjectSchema,
  ResourceNotReadyExceptionSchema,
} from '../components'

export const deleteObjectsOnCancelHandler = new Hono().post(
  '/DeleteObjectsOnCancel',
  describeRoute({
    operationId: 'DeleteObjectsOnCancel',
    description:
      '<p>For a specific governed table, provides a list of Amazon S3 objects that will be written during the current transaction and that can be automatically deleted if the transaction is canceled. Without this call, no Amazon S3 objects are automatically deleted when a transaction cancels. </p> <p> The Glue ETL library function <code>write_dynamic_frame.from_catalog()</code> includes an option to automatically call <code>DeleteObjectsOnCancel</code> before writes. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/transactions-data-operations.html#rolling-back-writes">Rolling Back Amazon S3 Writes</a>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteObjectsOnCancelResponseSchema) } },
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
        description: 'ResourceNotReadyException',
        content: { 'application/json': { schema: resolver(ResourceNotReadyExceptionSchema) } },
      },
      '487': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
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
    v.object({
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
          ),
        ),
      ),
      DatabaseName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The database that contains the governed table.'),
      ),
      TableName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the governed table.'),
      ),
      TransactionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\p{L}\p{N}\p{P}]*/u),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('ID of the transaction that the writes occur in.'),
      ),
      Objects: v.pipe(
        v.pipe(v.array(VirtualObjectSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
