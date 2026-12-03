import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsCommentsSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
  ObjsResponseMetadataSchema,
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

export const filesInfoHandler = new Hono().get(
  '/files.info',
  describeRoute({
    description: 'Gets information about a file.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/files.info',
    },
    operationId: 'files_info',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  comments: [],
                  file: {
                    channels: ['C0T8SE4AU'],
                    comments_count: 0,
                    created: 1531763342,
                    deanimate_gif: 'https://.../tedair_deanimate_gif.png',
                    display_as_bot: false,
                    editable: false,
                    external_type: '',
                    filetype: 'gif',
                    groups: [],
                    has_rich_preview: false,
                    id: 'F0S43PZDF',
                    image_exif_rotation: 1,
                    ims: [],
                    is_external: false,
                    is_public: true,
                    is_starred: false,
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
                    shares: {
                      public: {
                        C0T8SE4AU: [
                          {
                            channel_name: 'file-under',
                            latest_reply: '1531763348.000001',
                            reply_count: 1,
                            reply_users: ['U061F7AUR'],
                            reply_users_count: 1,
                            team_id: 'T061EG9R6',
                            thread_ts: '1531763273.000015',
                            ts: '1531763348.000001',
                          },
                        ],
                      },
                    },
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
                  ok: true,
                  response_metadata: { next_cursor: 'dGVhbTpDMUg5UkVTR0w=' },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    comments: ObjsCommentsSchema,
                    content_html: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                    editor: Type.Optional(DefsUserIdSchema),
                    file: ObjsFileSchema,
                    ok: DefsOkTrueSchema,
                    paging: Type.Optional(ObjsPagingSchema),
                    response_metadata: Type.Optional(ObjsResponseMetadataSchema),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from files.info method',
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
                      Type.Literal('file_not_found'),
                      Type.Literal('file_deleted'),
                      Type.Literal('timezone_count_failed'),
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
                    description: 'Schema for error response from files.info method',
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
        file: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        page: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        cursor: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
