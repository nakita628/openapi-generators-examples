import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    validator('param', type({ slug: 'string' })),
    validator('header', type({ 'x-readme-version': 'string' })),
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
    validator('param', type({ slug: 'string' })),
    validator('header', type({ 'x-readme-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
