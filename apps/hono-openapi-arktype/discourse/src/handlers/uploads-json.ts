import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                id: 'number.integer',
                url: 'string',
                original_filename: 'string',
                filesize: 'number.integer',
                width: 'number.integer',
                height: 'number.integer',
                thumbnail_width: 'number.integer',
                thumbnail_height: 'number.integer',
                extension: 'string',
                short_url: 'string',
                short_path: 'string',
                retain_hours: 'string | null',
                human_filesize: 'string',
                'dominant_color?': 'string | null',
                'thumbnail?': type(
                  type({
                    'id?': 'number.integer',
                    'upload_id?': 'number.integer',
                    'url?': 'string',
                    'extension?': 'string',
                    'width?': 'number.integer',
                    'height?': 'number.integer',
                    'filesize?': 'number.integer',
                    '+': 'reject',
                  }),
                ).or('null'),
                'optimized_video?': type(
                  type({
                    'id?': 'number.integer',
                    'upload_id?': 'number.integer',
                    'url?': 'string',
                    'extension?': 'string',
                    'filesize?': 'number.integer',
                    'sha1?': 'string',
                    'original_filename?': 'string',
                    '+': 'reject',
                  }),
                ).or('null'),
                '+': 'reject',
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'form',
    type({
      upload_type:
        "'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'",
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('required if uploading an avatar'),
      'synchronous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Use this flag to return an id and url'),
      'file?': 'File',
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
