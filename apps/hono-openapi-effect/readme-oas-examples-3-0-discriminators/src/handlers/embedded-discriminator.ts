import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DogSchema, CatSchema } from '../components'

export const embeddedDiscriminatorHandler = new Hono().patch(
  '/embedded-discriminator',
  describeRoute({
    summary: 'oneOf request with a nested allOf and embedded discriminator',
    description:
      'This operation contains a request schema of a `oneOf` that itself contains an `allOf` with a discriminator for the afformentioned `allOf`. This is considered an embedded discriminator.',
    responses: { '200': { description: 'Updated' } },
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Union([CatSchema, DogSchema]))),
  (c) => { throw new Error('Not implemented') },
)
