import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ownershipHandler = new Hono()
  .get(
    '/ownership',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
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
  .post(
    '/ownership/install',
    sValidator(
      'query',
      z.object({
        appId: z.string(),
        userId: z.string(),
        modelId: z.string().exactOptional(),
        model: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/uninstall/:ownershipId',
    sValidator('param', z.object({ ownershipId: z.string() })),
    sValidator(
      'query',
      z.object({
        userId: z.string(),
        cancelOwnership: z.stringbool().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ownership/:ownershipId',
    sValidator('param', z.object({ ownershipId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/:ownershipId',
    sValidator('param', z.object({ ownershipId: z.string() })),
    sValidator(
      'query',
      z.object({
        customData: z.string().exactOptional(),
        expires: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ownership/:ownershipId',
    sValidator('param', z.object({ ownershipId: z.string() })),
    sValidator(
      'query',
      z.object({
        customData: z.string().exactOptional(),
        expires: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
