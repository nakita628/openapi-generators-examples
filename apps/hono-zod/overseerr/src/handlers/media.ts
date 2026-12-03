import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mediaHandler = new Hono()
  .get(
    '/media',
    sValidator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        filter: z
          .enum(['all', 'available', 'partial', 'allavailable', 'processing', 'pending', 'deleted'])
          .nullable()
          .exactOptional(),
        sort: z.enum(['added', 'modified', 'mediaAdded']).default('added').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/media/:mediaId', sValidator('param', z.object({ mediaId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/media/:mediaId/:status',
    sValidator(
      'param',
      z.object({
        mediaId: z.string(),
        status: z.enum(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted']),
      }),
    ),
    sValidator(
      'json',
      z.object({
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:mediaId/watch_data',
    sValidator('param', z.object({ mediaId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
