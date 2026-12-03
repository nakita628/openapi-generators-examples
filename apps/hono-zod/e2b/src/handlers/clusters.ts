import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RigCapacityChangeSchema } from '../components'

export const clustersHandler = new Hono()
  .get(
    '/clusters/:clusterID/rigs',
    sValidator('param', z.object({ clusterID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:clusterID/rigs/:rigID/capacity',
    sValidator('param', z.object({ clusterID: z.uuid(), rigID: z.string() })),
    sValidator('json', RigCapacityChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:clusterID/rigs/instances/:instanceID',
    sValidator('param', z.object({ clusterID: z.uuid(), instanceID: z.string() })),
    sValidator('query', z.object({ decrementDesired: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/instances',
    sValidator('param', z.object({ clusterID: z.uuid(), rigID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/errors',
    sValidator('param', z.object({ clusterID: z.uuid(), rigID: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
