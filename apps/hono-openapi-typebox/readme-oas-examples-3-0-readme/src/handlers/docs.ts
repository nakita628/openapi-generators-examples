import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocSchemaPostSchema,
  DocSchemaPutSchema,
  DocSchemaResponseSchema,
  AuthForbiddenResponse,
  AuthUnauthorizedResponse,
  ErrorDOCINVALIDResponse,
  ErrorDOCNOTFOUNDResponse,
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

export const docsHandler = new Hono()
  .get(
    '/docs/:slug',
    describeRoute({
      operationId: 'getDoc',
      summary: 'Get doc',
      description: 'Returns the doc with this slug.',
      tags: ['Docs'],
      responses: {
        '200': {
          description: 'The doc exists and has been returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocSchemaResponseSchema)) },
          },
        },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorDOCNOTFOUNDResponse,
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
    '/docs/:slug',
    describeRoute({
      operationId: 'updateDoc',
      summary: 'Update doc',
      description: 'Update a doc with this slug.',
      tags: ['Docs'],
      responses: {
        '200': {
          description: 'The doc was successfully updated.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocSchemaResponseSchema)) },
          },
        },
        '400': ErrorDOCINVALIDResponse,
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorDOCNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DocSchemaPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docs/:slug',
    describeRoute({
      operationId: 'deleteDoc',
      summary: 'Delete doc',
      description: 'Delete the doc with this slug.',
      tags: ['Docs'],
      responses: {
        '204': { description: 'The doc was successfully updated.' },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorDOCNOTFOUNDResponse,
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
    '/docs/:slug/production',
    describeRoute({
      operationId: 'getProductionDoc',
      summary: 'Get production doc',
      description:
        'This is intended for use by enterprise users with staging enabled. This endpoint will return the live version of your document, whereas the standard endpoint will always return staging.',
      tags: ['Docs'],
      responses: {
        '200': {
          description: 'The doc exists and has been returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocSchemaResponseSchema)) },
          },
        },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorDOCNOTFOUNDResponse,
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
  .post(
    '/docs',
    describeRoute({
      operationId: 'createDoc',
      summary: 'Create doc',
      description: 'Create a new doc inside of this project.',
      tags: ['Docs'],
      responses: {
        '201': {
          description: 'The doc was successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocSchemaResponseSchema)) },
          },
        },
        '400': ErrorDOCINVALIDResponse,
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DocSchemaPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs/search',
    describeRoute({
      operationId: 'searchDocs',
      summary: 'Search docs',
      description: 'Returns all docs that match the search.',
      tags: ['Docs'],
      responses: {
        '200': { description: 'The search was successful and results were returned.' },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ search: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
