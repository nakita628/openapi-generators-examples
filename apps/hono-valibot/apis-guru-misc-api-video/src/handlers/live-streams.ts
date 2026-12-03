import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        streamKey: v.optional(v.string()),
        name: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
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
  .post('/live-streams', sValidator('json', LiveStreamCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/live-streams/:liveStreamId',
    sValidator('param', v.object({ liveStreamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId',
    sValidator('param', v.object({ liveStreamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/live-streams/:liveStreamId',
    sValidator('param', v.object({ liveStreamId: v.string() })),
    sValidator('json', LiveStreamUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/live-streams/:liveStreamId/thumbnail',
    sValidator('param', v.object({ liveStreamId: v.string() })),
    sValidator('form', LiveStreamThumbnailUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId/thumbnail',
    sValidator('param', v.object({ liveStreamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
