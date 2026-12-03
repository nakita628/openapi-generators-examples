import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const photosHandler = new Hono()
  .post(
    '/photos',
    sValidator(
      'form',
      z.object({
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({
            description:
              'Client device pixel ratio used to determine thumbnail size (default 1.0).',
          })
          .exactOptional(),
        photo: z.file().meta({ description: 'Photo to upload.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/photos/multiple',
    sValidator(
      'query',
      z.object({
        photo_ids: z.string(),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/photos/:photo_id', sValidator('param', z.object({ photo_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/photos/:photo_id/rotate',
    sValidator('param', z.object({ photo_id: z.string() })),
    sValidator(
      'query',
      z.object({
        degrees: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
