import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  files: z
                    .array(ObjsFileSchema)
                    .min(0)
                    .refine((val) => new Set(val).size === val.length),
                  ok: DefsOkTrueSchema,
                  paging: ObjsPagingSchema,
                })
                .meta({ description: 'Schema for successful response from files.list method' }),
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
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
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
                })
                .meta({ description: 'Schema for error response from files.list method' }),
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
    z.object({
      token: z.string().exactOptional(),
      user: z.string().exactOptional(),
      channel: z.string().exactOptional(),
      ts_from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      ts_to: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      types: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
      show_files_hidden_by_limit: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
