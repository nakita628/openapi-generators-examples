import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        title: v.optional(v.string()),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        description: v.optional(v.string()),
        liveStreamId: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        sortOrder: v.optional(v.string()),
        currentPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/videos', sValidator('json', VideoCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/videos/:videoId', sValidator('param', v.object({ videoId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/videos/:videoId', sValidator('param', v.object({ videoId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/videos/:videoId',
    sValidator('param', v.object({ videoId: v.string() })),
    sValidator('json', VideoUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions',
    sValidator('param', v.object({ videoId: v.string() })),
    sValidator(
      'query',
      v.object({
        currentPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions/:language',
    sValidator('param', v.object({ videoId: v.string(), language: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/captions/:language',
    sValidator('param', v.object({ videoId: v.string(), language: v.string() })),
    sValidator('form', CaptionsUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/captions/:language',
    sValidator('param', v.object({ videoId: v.string(), language: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/captions/:language',
    sValidator('param', v.object({ videoId: v.string(), language: v.string() })),
    sValidator('json', CaptionsUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters',
    sValidator('param', v.object({ videoId: v.string() })),
    sValidator(
      'query',
      v.object({
        currentPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters/:language',
    sValidator('param', v.object({ videoId: v.string(), language: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/chapters/:language',
    sValidator('param', v.object({ videoId: v.string(), language: v.string() })),
    sValidator('form', ChaptersUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/chapters/:language',
    sValidator('param', v.object({ videoId: v.string(), language: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/source',
    sValidator('param', v.object({ videoId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({ 'content-range': v.pipe(v.string(), v.regex(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)) }),
      ),
    ),
    sValidator('form', VideoUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/videos/:videoId/status', sValidator('param', v.object({ videoId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/videos/:videoId/thumbnail',
    sValidator('param', v.object({ videoId: v.string() })),
    sValidator('form', VideoThumbnailUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/thumbnail',
    sValidator('param', v.object({ videoId: v.string() })),
    sValidator('json', VideoThumbnailPickPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
