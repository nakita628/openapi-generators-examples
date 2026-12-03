import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.strictObject({
                id: z.int(),
                url: z.string(),
                original_filename: z.string(),
                filesize: z.int(),
                width: z.int(),
                height: z.int(),
                thumbnail_width: z.int(),
                thumbnail_height: z.int(),
                extension: z.string(),
                short_url: z.string(),
                short_path: z.string(),
                retain_hours: z.string().nullable(),
                human_filesize: z.string(),
                dominant_color: z.string().nullable().exactOptional(),
                thumbnail: z
                  .strictObject({
                    id: z.int().exactOptional(),
                    upload_id: z.int().exactOptional(),
                    url: z.string().exactOptional(),
                    extension: z.string().exactOptional(),
                    width: z.int().exactOptional(),
                    height: z.int().exactOptional(),
                    filesize: z.int().exactOptional(),
                  })
                  .nullable()
                  .exactOptional(),
                optimized_video: z
                  .strictObject({
                    id: z.int().exactOptional(),
                    upload_id: z.int().exactOptional(),
                    url: z.string().exactOptional(),
                    extension: z.string().exactOptional(),
                    filesize: z.int().exactOptional(),
                    sha1: z.string().exactOptional(),
                    original_filename: z.string().exactOptional(),
                  })
                  .nullable()
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'form',
    z.strictObject({
      upload_type: z.enum([
        'avatar',
        'profile_background',
        'card_background',
        'custom_emoji',
        'composer',
      ]),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'required if uploading an avatar' })
        .exactOptional(),
      synchronous: z
        .stringbool()
        .meta({ description: 'Use this flag to return an id and url' })
        .exactOptional(),
      file: z.file().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
