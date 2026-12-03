import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StorageOptimizerConfigSchema } from '../components'

export const updateTableStorageOptimizerHandler = new Hono().post(
  '/UpdateTableStorageOptimizer',
  sValidator(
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
  sValidator(
    'json',
    z.object({
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The Catalog ID of the table.' })
        .exactOptional(),
      DatabaseName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'Name of the database where the table is present.' }),
      TableName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'Name of the table for which to enable the storage optimizer.' }),
      StorageOptimizerConfig: z
        .record(z.string(), StorageOptimizerConfigSchema)
        .meta({ description: 'Name of the table for which to enable the storage optimizer.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
