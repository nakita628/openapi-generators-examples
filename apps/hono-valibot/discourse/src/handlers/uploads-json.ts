import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  sValidator(
    'form',
    v.strictObject({
      upload_type: v.picklist([
        'avatar',
        'profile_background',
        'card_background',
        'custom_emoji',
        'composer',
      ]),
      user_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('required if uploading an avatar'),
        ),
      ),
      synchronous: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Use this flag to return an id and url'),
        ),
      ),
      file: v.optional(v.file()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
