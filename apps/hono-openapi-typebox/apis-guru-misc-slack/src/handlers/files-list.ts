import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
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

export const filesListHandler = new Hono().get(
  '/files.list',
  describeRoute({
    description: 'List for a team, in a channel, or from a user with applied filters.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/files.list',
    },
    operationId: 'files_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  files: [
                    {
                      channels: ['C0T8SE4AU'],
                      comments_count: 0,
                      created: 1531763254,
                      deanimate_gif: 'https://.../billair_deanimate_gif.png',
                      display_as_bot: false,
                      editable: false,
                      external_type: '',
                      filetype: 'gif',
                      groups: [],
                      id: 'F0S43P1CZ',
                      image_exif_rotation: 1,
                      ims: [],
                      is_external: false,
                      is_public: true,
                      mimetype: 'image/gif',
                      mode: 'hosted',
                      name: 'billair.gif',
                      original_h: 226,
                      original_w: 176,
                      permalink: 'https://.../billair.gif',
                      permalink_public: 'https://.../...',
                      pjpeg: 'https://.../billair_pjpeg.jpg',
                      pretty_type: 'GIF',
                      public_url_shared: false,
                      size: 144538,
                      thumb_160: 'https://.../billair_=_160.png',
                      thumb_360: 'https://.../billair_360.png',
                      thumb_360_gif: 'https://.../billair_360.gif',
                      thumb_360_h: 226,
                      thumb_360_w: 176,
                      thumb_64: 'https://.../billair_64.png',
                      thumb_80: 'https://.../billair_80.png',
                      timestamp: 1531763254,
                      title: 'billair.gif',
                      url_private: 'https://.../billair.gif',
                      url_private_download: 'https://.../billair.gif',
                      user: 'U061F7AUR',
                      username: '',
                    },
                    {
                      channels: ['C0T8SE4AU'],
                      comments_count: 0,
                      created: 1531763342,
                      deanimate_gif: 'https://.../tedair_deanimate_gif.png',
                      display_as_bot: false,
                      editable: false,
                      external_type: '',
                      filetype: 'gif',
                      groups: [],
                      id: 'F0S43PZDF',
                      image_exif_rotation: 1,
                      ims: [],
                      is_external: false,
                      is_public: true,
                      mimetype: 'image/gif',
                      mode: 'hosted',
                      name: 'tedair.gif',
                      original_h: 226,
                      original_w: 176,
                      permalink: 'https://.../tedair.gif',
                      permalink_public: 'https://.../...',
                      pjpeg: 'https://.../tedair_pjpeg.jpg',
                      pretty_type: 'GIF',
                      public_url_shared: false,
                      size: 137531,
                      thumb_160: 'https://.../tedair_=_160.png',
                      thumb_360: 'https://.../tedair_360.png',
                      thumb_360_gif: 'https://.../tedair_360.gif',
                      thumb_360_h: 226,
                      thumb_360_w: 176,
                      thumb_64: 'https://.../tedair_64.png',
                      thumb_80: 'https://.../tedair_80.png',
                      timestamp: 1531763342,
                      title: 'tedair.gif',
                      url_private: 'https://.../tedair.gif',
                      url_private_download: 'https://.../tedair.gif',
                      user: 'U061F7AUR',
                      username: '',
                    },
                  ],
                  ok: true,
                  paging: { count: 100, page: 1, pages: 1, total: 2 },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    files: Type.Array(ObjsFileSchema, { minItems: 0, uniqueItems: true }),
                    ok: DefsOkTrueSchema,
                    paging: ObjsPagingSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from files.list method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('user_not_found'),
                      Type.Literal('unknown_type'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('no_permission'),
                      Type.Literal('user_is_bot'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_array_arg'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_type'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('team_added_to_org'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('request_timeout'),
                      Type.Literal('upgrade_required'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from files.list method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['files:read'] }],
    tags: ['files'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
        channel: Type.Optional(Type.String()),
        ts_from: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ts_to: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        types: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        page: Type.Optional(Type.String()),
        show_files_hidden_by_limit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
