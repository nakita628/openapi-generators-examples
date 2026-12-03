import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listTableStorageOptimizersHandler = new Hono().post(
  '/ListTableStorageOptimizers',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      TableName: z.string().min(1).max(255).meta({ description: 'Name of the table.' }),
      StorageOptimizerType: z
        .enum(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL'])
        .meta({
          description:
            'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
        })
        .exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'The number of storage optimizers to return on each call.' })
        .exactOptional(),
      NextToken: z
        .string()
        .meta({ description: 'A continuation token, if this is a continuation call.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
