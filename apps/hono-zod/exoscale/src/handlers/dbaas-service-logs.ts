import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EnumSortOrderSchema } from '../components'

export const dbaasServiceLogsHandler = new Hono().post(
  '/dbaas-service-logs/:service-name',
  sValidator('param', z.object({ 'service-name': z.string() })),
  sValidator(
    'json',
    z.object({
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(500n))
        .meta({ description: 'How many log entries to receive at most, up to 500 (default: 100)' })
        .exactOptional(),
      'sort-order': EnumSortOrderSchema.meta({
        description: 'Sort order for log messages (default: desc)',
      }).exactOptional(),
      offset: z.string().meta({ description: 'Opaque offset identifier' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
