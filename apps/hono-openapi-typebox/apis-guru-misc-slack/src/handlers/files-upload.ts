import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsFileSchema } from '../components'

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

export const filesUploadHandler = new Hono().post(
  '/files.upload',
  describeRoute({
    description: 'Uploads or creates a file.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/files.upload',
    },
    operationId: 'files_upload',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  file: {
                    channels: [],
                    comments_count: 0,
                    created: 1532293501,
                    display_as_bot: false,
                    editable: false,
                    external_type: '',
                    filetype: 'gif',
                    groups: [],
                    has_rich_preview: false,
                    id: 'F0TD00400',
                    image_exif_rotation: 1,
                    ims: ['D0L4B9P0Q'],
                    is_external: false,
                    is_public: false,
                    is_starred: false,
                    mimetype: 'image/jpeg',
                    mode: 'hosted',
                    name: 'dramacat.gif',
                    original_h: 366,
                    original_w: 526,
                    permalink: 'https://.../dramacat.gif',
                    permalink_public: 'https://.../More-Path-Components',
                    pretty_type: 'JPEG',
                    public_url_shared: false,
                    shares: {
                      private: {
                        D0L4B9P0Q: [
                          {
                            reply_count: 0,
                            reply_users: [],
                            reply_users_count: 0,
                            ts: '1532293503.000001',
                          },
                        ],
                      },
                    },
                    size: 43518,
                    thumb_160: 'https://.../dramacat_160.gif',
                    thumb_360: 'https://.../dramacat_360.gif',
                    thumb_360_h: 250,
                    thumb_360_w: 360,
                    thumb_480: 'https://.../dramacat_480.gif',
                    thumb_480_h: 334,
                    thumb_480_w: 480,
                    thumb_64: 'https://.../dramacat_64.gif',
                    thumb_80: 'https://.../dramacat_80.gif',
                    timestamp: 1532293501,
                    title: 'dramacat',
                    url_private: 'https://.../dramacat.gif',
                    url_private_download: 'https://.../dramacat.gif',
                    user: 'U0L4B9NSU',
                    username: '',
                  },
                  ok: true,
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { file: ObjsFileSchema, ok: DefsOkTrueSchema },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response files.upload method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Success response after uploading a file to a channel with an initial message',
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
                      Type.Literal('posting_to_general_channel_denied'),
                      Type.Literal('invalid_channel'),
                      Type.Literal('file_uploads_disabled'),
                      Type.Literal('file_uploads_except_images_disabled'),
                      Type.Literal('storage_limit_reached'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('no_permission'),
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
                    description: 'Schema for error response files.upload method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['files:write:user'] }],
    tags: ['files'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        channels: Type.Optional(
          Type.String({
            description:
              'Comma-separated list of channel names or IDs where the file will be shared.',
          }),
        ),
        content: Type.Optional(
          Type.String({
            description:
              'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
          }),
        ),
        file: Type.Optional(
          Type.String({
            description:
              'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
          }),
        ),
        filename: Type.Optional(Type.String({ description: 'Filename of file.' })),
        filetype: Type.Optional(
          Type.String({ description: 'A [file type](/types/file#file_types) identifier.' }),
        ),
        initial_comment: Type.Optional(
          Type.String({
            description: 'The message text introducing the file in specified `channels`.',
          }),
        ),
        thread_ts: Type.Optional(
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
        title: Type.Optional(Type.String({ description: 'Title of file.' })),
        token: Type.Optional(
          Type.String({ description: 'Authentication token. Requires scope: `files:write:user`' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
