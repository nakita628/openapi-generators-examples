import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  ItemListSchema,
  LabelSchema,
  ListOfItemIdsSchema,
  SpotListSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const setsHandler = new Hono()
  .get(
    '/sets/itemlists',
    sValidator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        metadata: z.string().exactOptional(),
        text: z.string().exactOptional(),
        total: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sha1: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sets/itemlists', sValidator('json', ItemListSchema), (c) => { throw new Error('Not implemented') })
  .get('/sets/itemlists/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sets/itemlists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ItemListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sets/itemlists/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/sets/itemlists/:id/ids', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sets/itemlists/:id/ids',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ListOfItemIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sets/itemlists/:id/ids/:itemId',
    sValidator('param', z.object({ id: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/spotlists',
    sValidator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        metadata: z.string().exactOptional(),
        text: z.string().exactOptional(),
        total: z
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
  .post('/sets/spotlists', sValidator('json', ItemListSchema), (c) => { throw new Error('Not implemented') })
  .get('/sets/spotlists/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sets/spotlists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SpotListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sets/spotlists/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/sets/spotlists/:id/ids', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sets/spotlists/:id/ids',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ListOfItemIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sets/spotlists/:id/ids/:itemId',
    sValidator('param', z.object({ id: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
