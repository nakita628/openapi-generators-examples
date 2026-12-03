import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VirtualObjectSchema } from '../components'

export const deleteObjectsOnCancelHandler = new Hono().post(
  '/DeleteObjectsOnCancel',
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
            'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
        })
        .exactOptional(),
      DatabaseName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The database that contains the governed table.' }),
      TableName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The name of the governed table.' }),
      TransactionId: z
        .string()
        .regex(/[\p{L}\p{N}\p{P}]*/u)
        .min(1)
        .max(255)
        .meta({ description: 'ID of the transaction that the writes occur in.' }),
      Objects: z
        .array(VirtualObjectSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
