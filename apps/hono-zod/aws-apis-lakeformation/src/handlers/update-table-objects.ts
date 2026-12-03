import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WriteOperationSchema } from '../components'

export const updateTableObjectsHandler = new Hono().post(
  '/UpdateTableObjects',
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
