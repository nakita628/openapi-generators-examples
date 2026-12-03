import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const curatedSetsHandler = new Hono().get(
  '/curated_sets/:slug',
  describeRoute({
    responses: { default: { description: 'Unexpected error' } },
    tags: ['curated_sets'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
