import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ConsumerSchema,
  OffsetCommitSeekListSchema,
  PartitionsSchema,
  TopicsSchema,
} from '../components'

export const consumersHandler = new Hono()
  .post(
    '/consumers/:groupid',
    sValidator('param', v.object({ groupid: v.string() })),
    sValidator('json', ConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/beginning',
    sValidator('param', v.object({ groupid: v.string(), name: v.string() })),
    sValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/end',
    sValidator('param', v.object({ groupid: v.string(), name: v.string() })),
    sValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator('param', v.object({ groupid: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator('param', v.object({ groupid: v.string(), name: v.string() })),
    sValidator('json', TopicsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator('param', v.object({ groupid: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions',
    sValidator('param', v.object({ groupid: v.string(), name: v.string() })),
    sValidator('json', OffsetCommitSeekListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/assignments',
    sValidator('param', v.object({ groupid: v.string(), name: v.string() })),
    sValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/records',
    sValidator('param', v.object({ groupid: v.string(), name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          max_bytes: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name',
    sValidator('param', v.object({ groupid: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/offsets',
    sValidator('param', v.object({ groupid: v.string(), name: v.string() })),
    sValidator('json', OffsetCommitSeekListSchema),
    (c) => { throw new Error('Not implemented') },
  )
