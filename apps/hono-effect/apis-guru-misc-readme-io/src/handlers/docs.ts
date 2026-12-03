import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DocSchema } from '../components'

export const docsHandler = new Hono()
  .post(
    '/docs',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs/search',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docs/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/docs/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docs/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
