import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const requestHandler = new Hono()
  .get(
    '/request',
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
          .enum([
            'all',
            'approved',
            'available',
            'pending',
            'processing',
            'unavailable',
            'failed',
            'deleted',
            'completed',
          ])
          .nullable()
          .exactOptional(),
        sort: z.enum(['added', 'modified']).default('added').exactOptional(),
        requestedBy: z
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
              .meta({ examples: [1] }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request',
    sValidator(
      'json',
      z.object({
        mediaType: z.enum(['movie', 'tv']).meta({ examples: ['movie'] }),
        mediaId: z.number().meta({ examples: [123] }),
        tvdbId: z
          .number()
          .meta({ examples: [123] })
          .exactOptional(),
        seasons: z.xor([z.array(z.number().min(0)), z.literal('all')]).exactOptional(),
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        serverId: z.number().exactOptional(),
        profileId: z.number().exactOptional(),
        rootFolder: z.string().exactOptional(),
        languageProfileId: z.number().exactOptional(),
        userId: z.number().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/request/count', (c) => { throw new Error('Not implemented') })
  .get('/request/:requestId', sValidator('param', z.object({ requestId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/request/:requestId',
    sValidator('param', z.object({ requestId: z.string() })),
    sValidator(
      'json',
      z.object({
        mediaType: z.enum(['movie', 'tv']),
        seasons: z.array(z.number().min(0)).exactOptional(),
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        serverId: z.number().exactOptional(),
        profileId: z.number().exactOptional(),
        rootFolder: z.string().exactOptional(),
        languageProfileId: z.number().exactOptional(),
        userId: z.number().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/request/:requestId',
    sValidator('param', z.object({ requestId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/retry',
    sValidator('param', z.object({ requestId: z.string().meta({ examples: ['1'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/:status',
    sValidator(
      'param',
      z.object({
        requestId: z.string().meta({ examples: ['1'] }),
        status: z.enum(['approve', 'decline']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
