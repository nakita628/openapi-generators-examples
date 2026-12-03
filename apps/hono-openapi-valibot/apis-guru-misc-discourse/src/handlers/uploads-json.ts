import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  describeRoute({
    operationId: 'createUpload',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.strictObject({
                dominant_color: v.optional(v.nullable(v.string())),
                extension: v.string(),
                filesize: v.pipe(v.number(), v.integer()),
                height: v.pipe(v.number(), v.integer()),
                human_filesize: v.string(),
                id: v.pipe(v.number(), v.integer()),
                original_filename: v.string(),
                retain_hours: v.nullable(v.string()),
                short_path: v.string(),
                short_url: v.string(),
                thumbnail_height: v.pipe(v.number(), v.integer()),
                thumbnail_width: v.pipe(v.number(), v.integer()),
                url: v.string(),
                width: v.pipe(v.number(), v.integer()),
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
    v.strictObject({
      file: v.optional(v.any()),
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
      type: v.picklist([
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
