import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const categoriesHandler = new Hono()
  .get(
    '/categories/:slug',
    describeRoute({
      description: 'Returns the category with this slug',
      operationId: 'getCategory',
      responses: {
        '200': { description: 'The category exists and has been returned' },
        '404': { description: 'There is no category with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Get category',
      tags: ['Categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    describeRoute({
      description: 'Returns the docs and children docs within this category',
      operationId: 'getCategoryDocs',
      responses: {
        '200': { description: 'The category exists and all of the docs have been returned' },
        '404': { description: 'There is no category with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Get docs for category',
      tags: ['Categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
