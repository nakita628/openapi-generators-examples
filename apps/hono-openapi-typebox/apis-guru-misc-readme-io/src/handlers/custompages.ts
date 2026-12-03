import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CustomPageSchema } from '../components'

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

export const custompagesHandler = new Hono()
  .get(
    '/custompages',
    describeRoute({
      description: 'Returns a list of custom pages associated with the project API key',
      operationId: 'getCustomPages',
      responses: {
        '200': { description: 'OK', headers: { Link: { $ref: '#/components/headers/link' } } },
      },
      security: [{ apiKey: [] }],
      summary: 'Get custom pages',
      tags: ['Custom Pages'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custompages',
    describeRoute({
      description: 'Create a new custom page inside of this project',
      operationId: 'createCustomPage',
      responses: {
        '201': { description: 'The custom page has successfully been created' },
        '400': { description: 'There was a validation error during creation' },
      },
      security: [{ apiKey: [] }],
      summary: 'Create custom page',
      tags: ['Custom Pages'],
    }),
    validator('json', toStandardSchemaV1(CustomPageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custompages/:slug',
    describeRoute({
      description: 'Returns the custom page with this slug',
      operationId: 'getCustomPage',
      responses: {
        '200': { description: 'The custom page exists and has been returned' },
        '404': { description: 'There is no custom page with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Get custom page',
      tags: ['Custom Pages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custompages/:slug',
    describeRoute({
      description: 'Update a custom page with this slug',
      operationId: 'updateCustomPage',
      responses: {
        '200': { description: 'The custom page has successfully been updated' },
        '400': { description: 'There was a validation error during update' },
        '404': { description: 'There is no custom page with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Update custom page',
      tags: ['Custom Pages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator('json', toStandardSchemaV1(CustomPageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custompages/:slug',
    describeRoute({
      description: 'Delete the custom page with this slug',
      operationId: 'deleteCustomPage',
      responses: {
        '204': { description: 'The custom page has successfully been updated' },
        '404': { description: 'There is no custom page with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Delete custom page',
      tags: ['Custom Pages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
