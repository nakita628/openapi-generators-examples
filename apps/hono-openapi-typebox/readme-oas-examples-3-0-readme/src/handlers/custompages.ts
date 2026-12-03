import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CustomPageSchema,
  AuthForbiddenResponse,
  AuthUnauthorizedResponse,
  ErrorCUSTOMPAGEINVALIDResponse,
  ErrorCUSTOMPAGENOTFOUNDResponse,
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

export const custompagesHandler = new Hono()
  .get(
    '/custompages',
    describeRoute({
      operationId: 'getCustomPages',
      summary: 'Get custom pages',
      description: 'Returns a list of custom pages.',
      tags: ['Custom Pages'],
      responses: {
        '200': {
          description: 'The list of custom pages.',
          headers: {
            Link: { $ref: '#/components/headers/link' },
            'x-total-count': { $ref: '#/components/headers/x-total-count' },
          },
        },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custompages',
    describeRoute({
      operationId: 'createCustomPage',
      summary: 'Create custom page',
      description: 'Create a new custom page inside of this project.',
      tags: ['Custom Pages'],
      responses: {
        '201': { description: 'The custom page was successfully created.' },
        '400': ErrorCUSTOMPAGEINVALIDResponse,
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('json', toStandardSchemaV1(CustomPageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custompages/:slug',
    describeRoute({
      operationId: 'getCustomPage',
      summary: 'Get custom page',
      description: 'Returns the custom page with this slug.',
      tags: ['Custom Pages'],
      responses: {
        '200': { description: 'The custom page exists and has been returned.' },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorCUSTOMPAGENOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custompages/:slug',
    describeRoute({
      operationId: 'updateCustomPage',
      summary: 'Update custom page',
      description: 'Update a custom page with this slug.',
      tags: ['Custom Pages'],
      responses: {
        '200': { description: 'The custom page was successfully updated.' },
        '400': ErrorCUSTOMPAGEINVALIDResponse,
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorCUSTOMPAGENOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator('json', toStandardSchemaV1(CustomPageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custompages/:slug',
    describeRoute({
      operationId: 'deleteCustomPage',
      summary: 'Delete custom page',
      description: 'Delete the custom page with this slug.',
      tags: ['Custom Pages'],
      responses: {
        '204': { description: 'The custom page was successfully updated.' },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorCUSTOMPAGENOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
