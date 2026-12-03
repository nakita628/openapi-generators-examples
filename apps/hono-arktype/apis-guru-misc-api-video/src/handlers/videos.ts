import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'title?': 'string',
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'description?': 'string',
        'liveStreamId?': 'string',
        'sortBy?': 'string',
        'sortOrder?': 'string',
        'currentPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/videos', sValidator('json', VideoCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/videos/:videoId', sValidator('param', type({ videoId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/videos/:videoId', sValidator('param', type({ videoId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/videos/:videoId',
    sValidator('param', type({ videoId: 'string' })),
    sValidator('json', VideoUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions',
    sValidator('param', type({ videoId: 'string' })),
    sValidator(
      'query',
      type({
        'currentPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions/:language',
    sValidator('param', type({ videoId: 'string', language: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/captions/:language',
    sValidator('param', type({ videoId: 'string', language: 'string' })),
    sValidator('form', CaptionsUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/captions/:language',
    sValidator('param', type({ videoId: 'string', language: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/captions/:language',
    sValidator('param', type({ videoId: 'string', language: 'string' })),
    sValidator('json', CaptionsUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters',
    sValidator('param', type({ videoId: 'string' })),
    sValidator(
      'query',
      type({
        'currentPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters/:language',
    sValidator('param', type({ videoId: 'string', language: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/chapters/:language',
    sValidator('param', type({ videoId: 'string', language: 'string' })),
    sValidator('form', ChaptersUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/chapters/:language',
    sValidator('param', type({ videoId: 'string', language: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/source',
    sValidator('param', type({ videoId: 'string' })),
    sValidator(
      'header',
      type({ 'content-range?': type('string').and(/^bytes [0-9]*-[0-9]*\/[0-9]*$/) }),
    ),
    sValidator('form', VideoUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/videos/:videoId/status', sValidator('param', type({ videoId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/videos/:videoId/thumbnail',
    sValidator('param', type({ videoId: 'string' })),
    sValidator('form', VideoThumbnailUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/thumbnail',
    sValidator('param', type({ videoId: 'string' })),
    sValidator('json', VideoThumbnailPickPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
