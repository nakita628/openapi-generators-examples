import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VirtualObjectSchema } from '../components'

export const deleteObjectsOnCancelHandler = new Hono().post(
  '/DeleteObjectsOnCancel',
  sValidator(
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
  sValidator(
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
