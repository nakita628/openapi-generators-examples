import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GcsImportSchema, S3ImportSchema } from '../components'

export const improperDiscriminatorPlacementHandler = new Hono().patch(
  '/improper-discriminator-placement',
  sValidator(
    'json',
    type({
      'connector_type?': "'s3Import' | 'gcsImport'",
      'connector_properties?': type(
        type(GcsImportSchema).and({ connector_type: "'gcsImport'" }),
      ).or(type(S3ImportSchema).and({ connector_type: "'s3Import'" })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
