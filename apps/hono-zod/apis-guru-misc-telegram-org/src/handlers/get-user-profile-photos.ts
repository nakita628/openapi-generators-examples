import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getUserProfilePhotosHandler = new Hono().post(
  '/getUserProfilePhotos',
  sValidator(
    'json',
    z.object({
      limit: z
        .int()
        .min(1)
        .max(100)
        .default(100)
        .meta({
          description:
            'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
        })
        .exactOptional(),
      offset: z
        .int()
        .meta({
          description:
            'Sequential number of the first photo to be returned. By default, all photos are returned.',
        })
        .exactOptional(),
      user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
    }),
  ),
  sValidator(
    'form',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .meta({
          description:
            'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'Sequential number of the first photo to be returned. By default, all photos are returned.',
        })
        .exactOptional(),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Unique identifier of the target user' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
