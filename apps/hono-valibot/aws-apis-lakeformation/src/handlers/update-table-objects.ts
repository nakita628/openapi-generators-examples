import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WriteOperationSchema } from '../components'

export const updateTableObjectsHandler = new Hono().post(
  '/UpdateTableObjects',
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
            'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
          ),
        ),
      ),
      DatabaseName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The database containing the governed table to update.'),
      ),
      TableName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The governed table to update.'),
      ),
      TransactionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\p{L}\p{N}\p{P}]*/u),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The transaction at which to do the write.'),
        ),
      ),
      WriteOperations: v.pipe(
        v.pipe(v.array(WriteOperationSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
