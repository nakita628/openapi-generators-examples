import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  LiveStreamCreatePayloadSchema,
  LiveStreamThumbnailUploadPayloadSchema,
  LiveStreamUpdatePayloadSchema,
} from '../components'

export const liveStreamsHandler = new Hono()
  .get(
    '/live-streams',
    sValidator(
      'query',
      type({
        'streamKey?': 'string',
        'name?': 'string',
        'sortBy?': 'string',
        'sortOrder?': "'asc' | 'desc'",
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
  .post('/live-streams', sValidator('json', LiveStreamCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/live-streams/:liveStreamId',
    sValidator('param', type({ liveStreamId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId',
    sValidator('param', type({ liveStreamId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/live-streams/:liveStreamId',
    sValidator('param', type({ liveStreamId: 'string' })),
    sValidator('json', LiveStreamUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/live-streams/:liveStreamId/thumbnail',
    sValidator('param', type({ liveStreamId: 'string' })),
    sValidator('form', LiveStreamThumbnailUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId/thumbnail',
    sValidator('param', type({ liveStreamId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
