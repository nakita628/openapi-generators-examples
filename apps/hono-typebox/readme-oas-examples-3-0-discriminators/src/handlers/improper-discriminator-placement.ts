import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GcsImportSchema, S3ImportSchema } from '../components'

export const improperDiscriminatorPlacementHandler = new Hono().patch(
  '/improper-discriminator-placement',
  tbValidator(
    'json',
    Type.Object({
      connector_type: Type.Optional(
        Type.Union([Type.Literal('s3Import'), Type.Literal('gcsImport')]),
      ),
      connector_properties: Type.Optional(
        Type.Union([
          Type.Intersect([
            GcsImportSchema,
            Type.Object({ connector_type: Type.Literal('gcsImport') }),
          ]),
          Type.Intersect([
            S3ImportSchema,
            Type.Object({ connector_type: Type.Literal('s3Import') }),
          ]),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
