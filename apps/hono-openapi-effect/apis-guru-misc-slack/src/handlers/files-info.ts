import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsCommentsSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
  ObjsResponseMetadataSchema,
} from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    comments: ObjsCommentsSchema,
                    content_html: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                    editor: Schema.optionalKey(DefsUserIdSchema),
                    file: ObjsFileSchema,
                    ok: DefsOkTrueSchema,
                    paging: Schema.optionalKey(ObjsPagingSchema),
                    response_metadata: Schema.optionalKey(ObjsResponseMetadataSchema),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'comments',
                          'content_html',
                          'editor',
                          'file',
                          'ok',
                          'paging',
                          'response_metadata',
                        ].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from files.info method',
                  }),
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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    callstack: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Note: PHP callstack is only visible in dev/qa',
                      }),
                    ),
                    error: Schema.Literals([
                      'file_not_found',
                      'file_deleted',
                      'timezone_count_failed',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'no_permission',
                      'invalid_arg_name',
                      'invalid_array_arg',
                      'invalid_charset',
                      'invalid_form_data',
                      'invalid_post_type',
                      'missing_post_type',
                      'team_added_to_org',
                      'invalid_json',
                      'json_not_object',
                      'request_timeout',
                      'upgrade_required',
                    ]),
                    ok: DefsOkFalseSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['callstack', 'error', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({ description: 'Schema for error response from files.info method' }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.optionalKey(Schema.String),
        file: Schema.optionalKey(Schema.String),
        count: Schema.optionalKey(Schema.String),
        page: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        cursor: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
