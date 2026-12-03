import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CategorySchema,
  ErrorCATEGORYINVALIDResponse,
  ErrorCATEGORYNOTFOUNDResponse,
} from '../components'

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
      toStandardSchemaV1(
        Type.Object({
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(Type.Intersect([CategorySchema, Type.Any()]))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CategorySchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
