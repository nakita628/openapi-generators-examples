import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LFTagValueSchema } from '../components'

export const updateLfTagHandler = new Hono().post(
  '/UpdateLFTag',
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
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        })
        .exactOptional(),
      TagKey: z
        .string()
        .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .min(1)
        .max(128)
        .meta({ description: 'The key-name for the LF-tag for which to add or delete values.' }),
      TagValuesToDelete: z
        .array(LFTagValueSchema)
        .min(1)
        .max(50)
        .meta({ description: 'A list of LF-tag values to delete from the LF-tag.' })
        .exactOptional(),
      TagValuesToAdd: z
        .array(LFTagValueSchema)
        .min(1)
        .max(50)
        .meta({ description: 'A list of LF-tag values to add from the LF-tag.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
