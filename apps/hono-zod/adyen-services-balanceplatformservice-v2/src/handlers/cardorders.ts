import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cardordersHandler = new Hono()
  .get(
    '/cardorders',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        cardManufacturingProfileId: z.string().exactOptional(),
        status: z.string().exactOptional(),
        txVariantCode: z.string().exactOptional(),
        createdSince: z.iso.datetime({ offset: true }).exactOptional(),
        createdUntil: z.iso.datetime({ offset: true }).exactOptional(),
        lockedSince: z.iso.datetime({ offset: true }).exactOptional(),
        lockedUntil: z.iso.datetime({ offset: true }).exactOptional(),
        serviceCenter: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cardorders/:id/items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
