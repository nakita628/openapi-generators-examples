import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsFileSchema } from '../components'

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
              z
                .strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema })
                .meta({ description: 'Schema for successful response files.upload method' }),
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
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
                    'posting_to_general_channel_denied',
                    'invalid_channel',
                    'file_uploads_disabled',
                    'file_uploads_except_images_disabled',
                    'storage_limit_reached',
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
                })
                .meta({ description: 'Schema for error response files.upload method' }),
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
    z.object({
      channels: z
        .string()
        .meta({
          description:
            'Comma-separated list of channel names or IDs where the file will be shared.',
        })
        .exactOptional(),
      content: z
        .string()
        .meta({
          description:
            'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
        })
        .exactOptional(),
      file: z
        .string()
        .meta({
          description:
            'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
        })
        .exactOptional(),
      filename: z.string().meta({ description: 'Filename of file.' }).exactOptional(),
      filetype: z
        .string()
        .meta({ description: 'A [file type](/types/file#file_types) identifier.' })
        .exactOptional(),
      initial_comment: z
        .string()
        .meta({ description: 'The message text introducing the file in specified `channels`.' })
        .exactOptional(),
      thread_ts: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description:
            "Provide another message's `ts` value to upload this file as a reply. Never use a reply's `ts` value; use its parent instead.",
        })
        .exactOptional(),
      title: z.string().meta({ description: 'Title of file.' }).exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `files:write:user`' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
