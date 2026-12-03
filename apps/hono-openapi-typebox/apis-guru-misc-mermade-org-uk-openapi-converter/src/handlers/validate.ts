import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ValidationResultSchema } from '../components'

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

export const validateHandler = new Hono()
  .get(
    '/validate',
    describeRoute({
      description: '',
      operationId: 'validateUrl',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationResultSchema)) },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(ValidationResultSchema)) },
          },
          description: 'default',
        },
      },
      summary: 'Validate an OpenAPI 3.0.x definition',
      tags: ['validation'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ url: Type.String({ format: 'uri' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/validate',
    describeRoute({
      description: '',
      operationId: 'validate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationResultSchema)) },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(ValidationResultSchema)) },
          },
          description: 'default',
        },
        '400': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'Invalid request',
        },
      },
      summary: 'Validate an OpenAPI 3.0.x definition supplied in the body of the request',
      tags: ['validation'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          filename: Type.Optional(Type.String({ description: 'The file to upload and validate' })),
          source: Type.Optional(
            Type.String({ description: 'The text of an OpenAPI 3.0.x definition to validate' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
