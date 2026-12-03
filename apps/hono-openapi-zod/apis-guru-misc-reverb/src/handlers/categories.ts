import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator('param', z.object({ product_type: z.string(), category: z.string() })),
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
    validator('param', z.object({ uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
