import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        streamKey: z.string().exactOptional(),
        name: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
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
  .post('/live-streams', sValidator('json', LiveStreamCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/live-streams/:liveStreamId',
    sValidator('param', z.object({ liveStreamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId',
    sValidator('param', z.object({ liveStreamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/live-streams/:liveStreamId',
    sValidator('param', z.object({ liveStreamId: z.string() })),
    sValidator('json', LiveStreamUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/live-streams/:liveStreamId/thumbnail',
    sValidator('param', z.object({ liveStreamId: z.string() })),
    sValidator('form', LiveStreamThumbnailUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId/thumbnail',
    sValidator('param', z.object({ liveStreamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
