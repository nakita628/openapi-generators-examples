import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        perPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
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
    validator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    validator('json', v.intersect([CategorySchema, v.any()])),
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
    validator('param', v.object({ slug: v.string() })),
    validator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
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
    validator('param', v.object({ slug: v.string() })),
    validator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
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
    validator('param', v.object({ slug: v.string() })),
    validator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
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
    validator('param', v.object({ slug: v.string() })),
    validator('header', v.partial(v.object({ 'x-readme-version': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
