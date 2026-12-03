import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CaptionsUpdatePayloadSchema,
  CaptionsUploadPayloadSchema,
  ChaptersUpdatePayloadSchema,
  VideoCreatePayloadSchema,
  VideoThumbnailPickPayloadSchema,
  VideoThumbnailUploadPayloadSchema,
  VideoUpdatePayloadSchema,
  VideoUploadPayloadSchema,
} from '../components'

export const videosHandler = new Hono()
  .get(
    '/videos',
    sValidator(
      'query',
      z.object({
        title: z.string().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        liveStreamId: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortOrder: z.string().exactOptional(),
        currentPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/videos', sValidator('json', VideoCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/videos/:videoId', sValidator('param', z.object({ videoId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/videos/:videoId', sValidator('param', z.object({ videoId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/videos/:videoId',
    sValidator('param', z.object({ videoId: z.string() })),
    sValidator('json', VideoUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions',
    sValidator('param', z.object({ videoId: z.string() })),
    sValidator(
      'query',
      z.object({
        currentPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions/:language',
    sValidator('param', z.object({ videoId: z.string(), language: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/captions/:language',
    sValidator('param', z.object({ videoId: z.string(), language: z.string() })),
    sValidator('form', CaptionsUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/captions/:language',
    sValidator('param', z.object({ videoId: z.string(), language: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/captions/:language',
    sValidator('param', z.object({ videoId: z.string(), language: z.string() })),
    sValidator('json', CaptionsUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters',
    sValidator('param', z.object({ videoId: z.string() })),
    sValidator(
      'query',
      z.object({
        currentPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters/:language',
    sValidator('param', z.object({ videoId: z.string(), language: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/chapters/:language',
    sValidator('param', z.object({ videoId: z.string(), language: z.string() })),
    sValidator('form', ChaptersUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/chapters/:language',
    sValidator('param', z.object({ videoId: z.string(), language: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/source',
    sValidator('param', z.object({ videoId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-range': z
          .string()
          .regex(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)
          .exactOptional(),
      }),
    ),
    sValidator('form', VideoUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/videos/:videoId/status', sValidator('param', z.object({ videoId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/videos/:videoId/thumbnail',
    sValidator('param', z.object({ videoId: z.string() })),
    sValidator('form', VideoThumbnailUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/thumbnail',
    sValidator('param', z.object({ videoId: z.string() })),
    sValidator('json', VideoThumbnailPickPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
