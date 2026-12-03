import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { GcsImportSchema, S3ImportSchema } from '../components'

export const improperDiscriminatorPlacementHandler = new Hono().patch(
  '/improper-discriminator-placement',
  describeRoute({
    operationId: 'oneOfWithImproperlyPlacedDiscriminator',
    summary: 'oneOf with a discriminator that is referencing a property up a level',
    description:
      "This operation has a `discriminator` that's in reference to a property a level above it. **This is an improper use of discriminators.** Though this is improper, in this case we should ignore the discriminator instead of failing to render the operation.",
    tags: ['Quirks'],
    responses: { '200': { description: 'OK' } },
  }),
  validator(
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
