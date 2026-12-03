import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GcsImportSchema, S3ImportSchema } from '../components'

export const improperDiscriminatorPlacementHandler = new Hono().patch(
  '/improper-discriminator-placement',
  sValidator(
    'json',
    z.object({
      connector_type: z.enum(['s3Import', 'gcsImport']).exactOptional(),
      connector_properties: z
        .xor([
          z.intersection(GcsImportSchema, z.object({ connector_type: z.literal('gcsImport') })),
          z.intersection(S3ImportSchema, z.object({ connector_type: z.literal('s3Import') })),
        ])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
