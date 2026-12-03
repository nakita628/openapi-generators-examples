import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const qrHandler = new Hono()
  .get(
    '/qr',
    describeRoute({
      description: 'Generate a QR code based on the provided parameters.',
      responses: {
        '200': {
          content: {
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'A generated QR code image.',
        },
      },
      summary: 'Generate a QR code (GET)',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          width: Type.Optional(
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
          height: Type.Optional(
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
          format: Type.Optional(Type.String()),
          margin: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qr',
    describeRoute({
      description: 'Generate a QR code based on the provided configuration in the request body.',
      responses: {
        '200': {
          content: {
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'A generated QR code image.',
        },
      },
      summary: 'Generate a QR code (POST)',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.String({ description: "The output format of the QR code, e.g., 'png' or 'svg'." }),
          ),
          height: Type.Optional(
            Type.Integer({ description: 'The height of the QR code in pixels.' }),
          ),
          margin: Type.Optional(
            Type.Integer({ description: 'The margin around the QR code in pixels.' }),
          ),
          text: Type.Optional(
            Type.String({ description: 'The text to be encoded in the QR code.' }),
          ),
          width: Type.Optional(
            Type.Integer({ description: 'The width of the QR code in pixels.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
