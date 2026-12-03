import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chargeMetricsHandler = new Hono()
  .get(
    '/charge-metrics/data/charge-metrics',
    sValidator(
      'query',
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }),
        toTimestamp: z.iso.datetime({ offset: true }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        accept: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charge-metrics/data/charge-metrics-discount-allocation-detail',
    sValidator(
      'query',
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }),
        toTimestamp: z.iso.datetime({ offset: true }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        accept: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
