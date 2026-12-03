import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  StartTransactionResponseSchema,
} from '../components'

export const startTransactionHandler = new Hono().post(
  '/StartTransaction',
  describeRoute({
    operationId: 'StartTransaction',
    description:
      'Starts a new transaction and returns its transaction ID. Transaction IDs are opaque objects that you can use to identify a transaction.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartTransactionResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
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
        TransactionType: v.pipe(
          v.picklist(['READ_AND_WRITE', 'READ_ONLY']),
          v.description(
            'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
