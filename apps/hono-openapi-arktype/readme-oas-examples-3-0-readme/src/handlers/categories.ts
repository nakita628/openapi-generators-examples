import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CategorySchema,
  ErrorCATEGORYINVALIDResponse,
  ErrorCATEGORYNOTFOUNDResponse,
} from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      operationId: 'getCategories',
      summary: 'Get all categories',
      description: 'Returns all the categories for a specified version.',
      tags: ['Categories'],
      responses: {
        '200': {
          description: 'The list of categories.',
          headers: {
            Link: { $ref: '#/components/headers/link' },
            'x-total-count': { $ref: '#/components/headers/x-total-count' },
          },
        },
      },
      security: [{ apiKey: [] }],
    }),
    validator(
      'query',
      type({
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    validator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    describeRoute({
      operationId: 'createCategory',
      summary: 'Create category',
      description: 'Create a new category inside of this project.',
      tags: ['Categories'],
      responses: {
        '201': { description: 'The category has successfully been created.' },
        '400': ErrorCATEGORYINVALIDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('header', type({ 'x-readme-version?': 'string' })),
    validator('json', type(CategorySchema).and('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug',
    describeRoute({
      operationId: 'getCategory',
      summary: 'Get category',
      description: 'Returns the category with this slug.',
      tags: ['Categories'],
      responses: {
        '200': { description: 'The category exists and has been returned.' },
        '404': ErrorCATEGORYNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', type({ slug: 'string' })),
    validator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:slug',
    describeRoute({
      operationId: 'updateCategory',
      summary: 'Update category',
      description: 'Change the properties of a category.',
      tags: ['Categories'],
      responses: {
        '200': { description: 'The category was successfully updated.' },
        '400': ErrorCATEGORYINVALIDResponse,
        '404': ErrorCATEGORYNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', type({ slug: 'string' })),
    validator('header', type({ 'x-readme-version?': 'string' })),
    validator('json', CategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:slug',
    describeRoute({
      operationId: 'deleteCategory',
      summary: 'Delete category',
      description:
        'Delete the category with this slug.\n>⚠️Heads Up!\n> This will also delete all of the docs within this category.',
      tags: ['Categories'],
      responses: {
        '204': { description: 'The category was deleted.' },
        '404': ErrorCATEGORYNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', type({ slug: 'string' })),
    validator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    describeRoute({
      operationId: 'getCategoryDocs',
      summary: 'Get docs for category',
      description: 'Returns the docs and children docs within this category.',
      tags: ['Categories'],
      responses: {
        '200': { description: 'The category exists and all of the docs have been returned.' },
        '404': ErrorCATEGORYNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', type({ slug: 'string' })),
    validator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
