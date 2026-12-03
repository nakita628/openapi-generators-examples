import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FileResponseSchema } from '../components'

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

export const uploadsHandler = new Hono().post(
  '/uploads/',
  describeRoute({
    description: 'This POST-Method uploads a new file on the server.',
    operationId: 'uploads_create',
    responses: {
      '201': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FileResponseSchema)) },
        },
        description: '',
      },
      '400': { description: 'BAD REQUEST' },
    },
    summary: 'Upload a new image',
    tags: ['uploads'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        file: Type.String({
          description: 'File which should be uploaded. Supported file types are: JPEG and PNG',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
