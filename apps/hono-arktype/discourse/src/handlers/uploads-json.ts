import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  sValidator(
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
