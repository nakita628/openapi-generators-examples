import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GcsImportSchema, S3ImportSchema } from '../components'

export const improperDiscriminatorPlacementHandler = new Hono().patch(
  '/improper-discriminator-placement',
  sValidator(
    'json',
    v.partial(
      v.object({
        connector_type: v.picklist(['s3Import', 'gcsImport']),
        connector_properties: v.union([
          v.intersect([GcsImportSchema, v.object({ connector_type: v.literal('gcsImport') })]),
          v.intersect([S3ImportSchema, v.object({ connector_type: v.literal('s3Import') })]),
        ]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
