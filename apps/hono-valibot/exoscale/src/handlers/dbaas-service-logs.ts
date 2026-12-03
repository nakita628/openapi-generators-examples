import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EnumSortOrderSchema } from '../components'

export const dbaasServiceLogsHandler = new Hono().post(
  '/dbaas-service-logs/:service-name',
  sValidator('param', v.object({ 'service-name': v.string() })),
  sValidator(
    'json',
    v.partial(
      v.object({
        limit: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          v.description('How many log entries to receive at most, up to 500 (default: 100)'),
        ),
        'sort-order': v.pipe(
          EnumSortOrderSchema,
          v.description('Sort order for log messages (default: desc)'),
        ),
        offset: v.pipe(v.string(), v.description('Opaque offset identifier')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
