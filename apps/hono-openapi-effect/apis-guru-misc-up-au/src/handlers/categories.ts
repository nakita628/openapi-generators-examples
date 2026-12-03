import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GetCategoryResponseSchema, ListCategoriesResponseSchema } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      description:
        'Retrieve a list of all categories and their ancestry. The returned list\nis not paginated.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCategoriesResponseSchema)),
            },
          },
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: { Authorization: 'Bearer up:demo:WPt3A6fzd8WAsLLP' },
              pathParameters: {},
              payload: null,
              queryParameters: { 'filter[parent]': 'good-life' },
            },
            response: {
              data: [
                {
                  attributes: { name: 'Hobbies' },
                  id: 'hobbies',
                  links: { self: 'https://api.up.com.au/api/v1/categories/hobbies' },
                  relationships: {
                    children: {
                      data: [],
                      links: {
                        related:
                          'https://api.up.com.au/api/v1/categories?filter%5Bparent%5D=hobbies',
                      },
                    },
                    parent: {
                      data: { id: 'good-life', type: 'categories' },
                      links: { related: 'https://api.up.com.au/api/v1/categories/good-life' },
                    },
                  },
                  type: 'categories',
                },
                {
                  attributes: { name: 'Restaurants & Cafes' },
                  id: 'restaurants-and-cafes',
                  links: { self: 'https://api.up.com.au/api/v1/categories/restaurants-and-cafes' },
                  relationships: {
                    children: {
                      data: [],
                      links: {
                        related:
                          'https://api.up.com.au/api/v1/categories?filter%5Bparent%5D=restaurants-and-cafes',
                      },
                    },
                    parent: {
                      data: { id: 'good-life', type: 'categories' },
                      links: { related: 'https://api.up.com.au/api/v1/categories/good-life' },
                    },
                  },
                  type: 'categories',
                },
              ],
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'List categories',
      tags: ['Categories'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'filter[parent]': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:id',
    describeRoute({
      description: 'Retrieve a specific category by providing its unique identifier.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCategoryResponseSchema)),
            },
          },
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: { Authorization: 'Bearer up:demo:tOnteWbP5FzK52tt' },
              pathParameters: { id: 'home' },
              payload: null,
              queryParameters: {},
            },
            response: {
              data: {
                attributes: { name: 'Home' },
                id: 'home',
                links: { self: 'https://api.up.com.au/api/v1/categories/home' },
                relationships: {
                  children: {
                    data: [{ id: 'groceries', type: 'categories' }],
                    links: {
                      related: 'https://api.up.com.au/api/v1/categories?filter%5Bparent%5D=home',
                    },
                  },
                  parent: { data: null },
                },
                type: 'categories',
              },
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'Retrieve category',
      tags: ['Categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
