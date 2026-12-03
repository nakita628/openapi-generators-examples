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
    summary: 'Creates an upload',
    tags: ['Uploads'],
    operationId: 'createUpload',
    responses: {
      '200': {
        description: 'file uploaded',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    id: Type.Integer(),
                    url: Type.String(),
                    original_filename: Type.String(),
                    filesize: Type.Integer(),
                    width: Type.Integer(),
                    height: Type.Integer(),
                    thumbnail_width: Type.Integer(),
                    thumbnail_height: Type.Integer(),
                    extension: Type.String(),
                    short_url: Type.String(),
                    short_path: Type.String(),
                    retain_hours: Type.Union([Type.String(), Type.Null()]),
                    human_filesize: Type.String(),
                    dominant_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    thumbnail: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            id: Type.Optional(Type.Integer()),
                            upload_id: Type.Optional(Type.Integer()),
                            url: Type.Optional(Type.String()),
                            extension: Type.Optional(Type.String()),
                            width: Type.Optional(Type.Integer()),
                            height: Type.Optional(Type.Integer()),
                            filesize: Type.Optional(Type.Integer()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    optimized_video: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            id: Type.Optional(Type.Integer()),
                            upload_id: Type.Optional(Type.Integer()),
                            url: Type.Optional(Type.String()),
                            extension: Type.Optional(Type.String()),
                            filesize: Type.Optional(Type.Integer()),
                            sha1: Type.Optional(Type.String()),
                            original_filename: Type.Optional(Type.String()),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object(
        {
          upload_type: Type.Union([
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
          file: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
