import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const swaggerHandler = new Hono()
  .post(
    '/swagger',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED. Instead use https://docs.readme.com/developers/reference/api-specification#uploadapispecification to upload a Swagger file to ReadMe',
      operationId: 'uploadSwagger',
      responses: {
        '201': { description: 'The Swagger file was successfully imported' },
        '400': { description: 'There was a validation error during import' },
      },
      security: [{ apiKey: [] }],
      tags: ['Swagger'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ swagger: Type.Optional(Type.String({ description: 'Swagger file' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/swagger/:id',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED. Instead, use https://docs.readme.com/developers/reference/api-specification#updateapispecification to update a Swagger file.',
      operationId: 'updateSwagger',
      responses: {
        '200': { description: 'The Swagger file was successfully updated' },
        '400': { description: 'There was a validation error during import' },
        '404': { description: 'There is no Swagger file with that ID' },
      },
      security: [{ apiKey: [] }],
      tags: ['Swagger'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ swagger: Type.Optional(Type.String({ description: 'Swagger file' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/swagger/:id',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED. Instead, use https://docs.readme.com/developers/reference/api-specification#deleteapispecification to delete a Swagger file in ReadMe',
      operationId: 'deleteSwagger',
      responses: {
        '204': { description: 'The Swagger file was successfully deleted' },
        '404': { description: 'There is no Swagger file with that ID' },
      },
      security: [{ apiKey: [] }],
      tags: ['Swagger'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
