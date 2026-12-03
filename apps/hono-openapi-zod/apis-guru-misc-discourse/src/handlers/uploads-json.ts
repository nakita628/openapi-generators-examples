import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  describeRoute({
    operationId: 'createUpload',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.strictObject({
                dominant_color: z.string().nullable().exactOptional(),
                extension: z.string(),
                filesize: z.int(),
                height: z.int(),
                human_filesize: z.string(),
                id: z.int(),
                original_filename: z.string(),
                retain_hours: z.string().nullable(),
                short_path: z.string(),
                short_url: z.string(),
                thumbnail_height: z.int(),
                thumbnail_width: z.int(),
                url: z.string(),
                width: z.int(),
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
    z.strictObject({
      file: z.any().exactOptional(),
      synchronous: z
        .stringbool()
        .meta({ description: 'Use this flag to return an id and url' })
        .exactOptional(),
      type: z.enum(['avatar', 'profile_background', 'card_background', 'custom_emoji', 'composer']),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'required if uploading an avatar' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
