import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventsHandler = new Hono()
  .get(
    '/events/event-triggers',
    sValidator(
      'query',
      z.object({
        baseObject: z.string().exactOptional(),
        eventTypeName: z.string().exactOptional(),
        active: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/event-triggers',
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/event-triggers/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/event-triggers/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/event-triggers/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string(),
        'zuora-entity-ids': z.string().exactOptional(),
        'zuora-track-id': z.string().max(64).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
