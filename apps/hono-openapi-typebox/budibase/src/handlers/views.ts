import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SearchOutputSchema,
  RowSearchSchema,
  NameSearchSchema,
  ViewSchema,
  ViewOutputSchema,
  ViewSearchSchema,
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

export const viewsHandler = new Hono()
  .post(
    '/views',
    describeRoute({
      operationId: 'viewCreate',
      summary: 'Create a view',
      description: 'Create a view, this can be against an internal or external table.',
      tags: ['views'],
      responses: {
        '200': {
          description:
            'Returns the created view, including the ID which has been generated for it.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ViewOutputSchema)),
              examples: { view: { $ref: '#/components/examples/view' } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(ViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/views/:viewId',
    describeRoute({
      operationId: 'viewGetById',
      summary: 'Retrieve a view',
      description: 'Lookup a view, this could be internal or external.',
      tags: ['views'],
      responses: {
        '200': {
          description: 'Returns the retrieved view.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ViewOutputSchema)),
              examples: { view: { $ref: '#/components/examples/view' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ viewId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/views/:viewId',
    describeRoute({
      operationId: 'viewUpdate',
      summary: 'Update a view',
      description: 'Update a view, this can be against an internal or external table.',
      tags: ['views'],
      responses: {
        '200': {
          description: 'Returns the updated view.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ViewOutputSchema)),
              examples: { view: { $ref: '#/components/examples/view' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ viewId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(ViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/views/:viewId',
    describeRoute({
      operationId: 'viewDestroy',
      summary: 'Delete a view',
      description: 'Delete a view, this can be against an internal or external table.',
      tags: ['views'],
      responses: {
        '200': {
          description: 'Returns the deleted view.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ViewOutputSchema)),
              examples: { view: { $ref: '#/components/examples/view' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ viewId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/search',
    describeRoute({
      operationId: 'viewSearch',
      summary: 'Search for views',
      description: 'Based on view properties (currently only name) search for views.',
      tags: ['views'],
      responses: {
        '200': {
          description: 'Returns the found views, based on the search parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ViewSearchSchema)),
              examples: { views: { $ref: '#/components/examples/views' } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/:viewId/rows/search',
    describeRoute({
      operationId: 'rowViewSearch',
      summary: 'Search for rows in a view',
      tags: ['rows'],
      responses: {
        '200': {
          description:
            'The response will contain an array of rows that match the search parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchOutputSchema)),
              examples: { search: { $ref: '#/components/examples/rows' } },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ viewId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(RowSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
