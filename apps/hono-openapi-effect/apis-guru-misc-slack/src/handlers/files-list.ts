import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
} from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    files: Schema.Array(ObjsFileSchema).check(
                      Schema.isMinLength(0),
                      Schema.isUnique(),
                    ),
                    ok: DefsOkTrueSchema,
                    paging: ObjsPagingSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['files', 'ok', 'paging'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from files.list method',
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
                      'user_not_found',
                      'unknown_type',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'no_permission',
                      'user_is_bot',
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
                  .annotate({ description: 'Schema for error response from files.list method' }),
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
        user: Schema.optionalKey(Schema.String),
        channel: Schema.optionalKey(Schema.String),
        ts_from: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        ),
        ts_to: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        ),
        types: Schema.optionalKey(Schema.String),
        count: Schema.optionalKey(Schema.String),
        page: Schema.optionalKey(Schema.String),
        show_files_hidden_by_limit: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
