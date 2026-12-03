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

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  describeRoute({
    operationId: 'createUpload',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    dominant_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    extension: Type.String(),
                    filesize: Type.Integer(),
                    height: Type.Integer(),
                    human_filesize: Type.String(),
                    id: Type.Integer(),
                    original_filename: Type.String(),
                    retain_hours: Type.Union([Type.String(), Type.Null()]),
                    short_path: Type.String(),
                    short_url: Type.String(),
                    thumbnail_height: Type.Integer(),
                    thumbnail_width: Type.Integer(),
                    url: Type.String(),
                    width: Type.Integer(),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
        description: 'file uploaded',
      },
    },
    summary: 'Creates an upload',
    tags: ['Uploads'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object(
        {
          file: Type.Optional(Type.Any()),
          synchronous: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          type: Type.Union([
            Type.Literal('avatar'),
            Type.Literal('profile_background'),
            Type.Literal('card_background'),
            Type.Literal('custom_emoji'),
            Type.Literal('composer'),
          ]),
          user_id: Type.Optional(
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
        },
        { additionalProperties: false },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
