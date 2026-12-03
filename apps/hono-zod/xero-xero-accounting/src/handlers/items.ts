import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HistoryRecordsSchema, ItemsSchema } from '../components'

export const itemsHandler = new Hono()
  .get(
    '/Items',
    sValidator(
      'query',
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xero-tenant-id': z.string(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Items',
    sValidator(
      'query',
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items',
    sValidator(
      'query',
      z.object({
        summarizeErrors: z.stringbool().default(false).exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:ItemID',
    sValidator('param', z.object({ ItemID: z.uuid() })),
    sValidator(
      'query',
      z.object({
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Items/:ItemID',
    sValidator('param', z.object({ ItemID: z.uuid() })),
    sValidator(
      'query',
      z.object({
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Items/:ItemID',
    sValidator('param', z.object({ ItemID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Items/:ItemID/History',
    sValidator('param', z.object({ ItemID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Items/:ItemID/History',
    sValidator('param', z.object({ ItemID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
