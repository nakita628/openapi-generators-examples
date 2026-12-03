import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateAudienceOptionsSchema,
  CreateAudienceResponseSuccessSchema,
  GetAudienceResponseSuccessSchema,
  RemoveAudienceResponseSuccessSchema,
  ListAudiencesResponseSuccessSchema,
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

export const audiencesHandler = new Hono()
  .get(
    '/audiences',
    describeRoute({
      operationId: 'audiences/list',
      tags: ['Audiences'],
      summary: 'Retrieve a list of audiences',
      deprecated: true,
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAudiencesResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audiences',
    describeRoute({
      operationId: 'audiences/create',
      tags: ['Audiences'],
      summary: 'Create a list of contacts',
      deprecated: true,
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAudienceResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateAudienceOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audiences/:id',
    describeRoute({
      operationId: 'audiences/get',
      tags: ['Audiences'],
      summary: 'Retrieve a single audience',
      deprecated: true,
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAudienceResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audiences/:id',
    describeRoute({
      operationId: 'audiences/remove',
      tags: ['Audiences'],
      summary: 'Remove an existing audience',
      deprecated: true,
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveAudienceResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
