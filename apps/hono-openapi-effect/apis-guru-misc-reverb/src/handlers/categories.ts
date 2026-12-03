import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      description: 'List of supported product categories',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'List of supported product categories',
      tags: ['categories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/flat',
    describeRoute({
      responses: { default: { description: 'Unexpected error' } },
      tags: ['categories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/taxonomy',
    describeRoute({
      description: 'Full taxonomy tree of categories including middle categories',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Full taxonomy tree of categories including middle categories',
      tags: ['categories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:product_type/:category',
    describeRoute({
      description: 'Get subcategory details',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get subcategory details',
      tags: ['categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ product_type: Schema.String, category: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:uuid',
    describeRoute({
      description: 'Get category details',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get category details',
      tags: ['categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
