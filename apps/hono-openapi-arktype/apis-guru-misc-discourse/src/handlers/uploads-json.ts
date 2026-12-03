import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  describeRoute({
    operationId: 'createUpload',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'dominant_color?': 'string | null',
                extension: 'string',
                filesize: 'number.integer',
                height: 'number.integer',
                human_filesize: 'string',
                id: 'number.integer',
                original_filename: 'string',
                retain_hours: 'string | null',
                short_path: 'string',
                short_url: 'string',
                thumbnail_height: 'number.integer',
                thumbnail_width: 'number.integer',
                url: 'string',
                width: 'number.integer',
                '+': 'reject',
              }),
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
    type({
      'file?': 'unknown',
      'synchronous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Use this flag to return an id and url'),
      type: "'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'",
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('required if uploading an avatar'),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
