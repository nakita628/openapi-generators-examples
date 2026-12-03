import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StorageOptimizerConfigSchema } from '../components'

export const updateTableStorageOptimizerHandler = new Hono().post(
  '/UpdateTableStorageOptimizer',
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
          v.description('The Catalog ID of the table.'),
        ),
      ),
      DatabaseName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Name of the database where the table is present.'),
      ),
      TableName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Name of the table for which to enable the storage optimizer.'),
      ),
      StorageOptimizerConfig: v.pipe(
        v.record(v.string(), StorageOptimizerConfigSchema),
        v.description('Name of the table for which to enable the storage optimizer.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
