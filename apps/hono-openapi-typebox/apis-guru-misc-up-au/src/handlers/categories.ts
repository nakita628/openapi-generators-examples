import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetCategoryResponseSchema, ListCategoriesResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(ListCategoriesResponseSchema)),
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
      toStandardSchemaV1(Type.Object({ 'filter[parent]': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(GetCategoryResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
