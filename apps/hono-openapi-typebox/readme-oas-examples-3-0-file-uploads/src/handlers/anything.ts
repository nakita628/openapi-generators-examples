import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const anythingHandler = new Hono()
  .post(
    '/anything/image-png',
    describeRoute({
      summary: '`image/png` uploads',
      description:
        'Support for a `requestBody` with an `image/png` media type to upload a single image binary.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
      tags: ['image/png'],
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/multipart-formdata',
    describeRoute({
      summary: 'Multiple files',
      description:
        'Support for a `requestBody` with a `multipart/form-data` containing multiple files.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
      tags: ['multipart/form-data'],
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ filename: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/multipart-formdata',
    describeRoute({
      summary: 'Single file',
      description:
        'Support for a `requestBody` with a `multipart/form-data` media type.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
      tags: ['multipart/form-data'],
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          orderId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          userId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          documentFile: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
