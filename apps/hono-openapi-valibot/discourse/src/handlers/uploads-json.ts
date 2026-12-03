import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                original_filename: v.string(),
                filesize: v.pipe(v.number(), v.integer()),
                width: v.pipe(v.number(), v.integer()),
                height: v.pipe(v.number(), v.integer()),
                thumbnail_width: v.pipe(v.number(), v.integer()),
                thumbnail_height: v.pipe(v.number(), v.integer()),
                extension: v.string(),
                short_url: v.string(),
                short_path: v.string(),
                retain_hours: v.nullable(v.string()),
                human_filesize: v.string(),
                dominant_color: v.optional(v.nullable(v.string())),
                thumbnail: v.optional(
                  v.nullable(
                    v.partial(
                      v.strictObject({
                        id: v.pipe(v.number(), v.integer()),
                        upload_id: v.pipe(v.number(), v.integer()),
                        url: v.string(),
                        extension: v.string(),
                        width: v.pipe(v.number(), v.integer()),
                        height: v.pipe(v.number(), v.integer()),
                        filesize: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  ),
                ),
                optimized_video: v.optional(
                  v.nullable(
                    v.partial(
                      v.strictObject({
                        id: v.pipe(v.number(), v.integer()),
                        upload_id: v.pipe(v.number(), v.integer()),
                        url: v.string(),
                        extension: v.string(),
                        filesize: v.pipe(v.number(), v.integer()),
                        sha1: v.string(),
                        original_filename: v.string(),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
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
