import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ConsumerSchema,
  OffsetCommitSeekListSchema,
  PartitionsSchema,
  TopicsSchema,
} from '../components'

export const consumersHandler = new Hono()
  .post(
    '/consumers/:groupid',
    sValidator('param', type({ groupid: 'string' })),
    sValidator('json', ConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/beginning',
    sValidator('param', type({ groupid: 'string', name: 'string' })),
    sValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/end',
    sValidator('param', type({ groupid: 'string', name: 'string' })),
    sValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator('param', type({ groupid: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator('param', type({ groupid: 'string', name: 'string' })),
    sValidator('json', TopicsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name/subscription',
    sValidator('param', type({ groupid: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions',
    sValidator('param', type({ groupid: 'string', name: 'string' })),
    sValidator('json', OffsetCommitSeekListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/assignments',
    sValidator('param', type({ groupid: 'string', name: 'string' })),
    sValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/records',
    sValidator('param', type({ groupid: 'string', name: 'string' })),
    sValidator(
      'query',
      type({
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name',
    sValidator('param', type({ groupid: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/offsets',
    sValidator('param', type({ groupid: 'string', name: 'string' })),
    sValidator('json', OffsetCommitSeekListSchema),
    (c) => { throw new Error('Not implemented') },
  )
