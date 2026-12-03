import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ConsumerSchema,
  OffsetCommitSeekListSchema,
  PartitionsSchema,
  TopicsSchema,
} from '../components'

export const consumersHandler = new Hono()
  .post(
    '/consumers/:groupid',
    sValidator('param', z.object({ groupid: z.string() })),
    sValidator('json', ConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/beginning',
    sValidator('param', z.object({ groupid: z.string(), name: z.string() })),
    sValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/end',
    sValidator('param', z.object({ groupid: z.string(), name: z.string() })),
    sValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator('param', z.object({ groupid: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator('param', z.object({ groupid: z.string(), name: z.string() })),
    sValidator('json', TopicsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator('param', z.object({ groupid: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions',
    sValidator('param', z.object({ groupid: z.string(), name: z.string() })),
    sValidator('json', OffsetCommitSeekListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/assignments',
    sValidator('param', z.object({ groupid: z.string(), name: z.string() })),
    sValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/records',
    sValidator('param', z.object({ groupid: z.string(), name: z.string() })),
    sValidator(
      'query',
      z.object({
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        max_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name',
    sValidator('param', z.object({ groupid: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/offsets',
    sValidator('param', z.object({ groupid: z.string(), name: z.string() })),
    sValidator('json', OffsetCommitSeekListSchema),
    (c) => { throw new Error('Not implemented') },
  )
