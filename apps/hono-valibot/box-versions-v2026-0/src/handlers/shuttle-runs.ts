import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const shuttleRunsHandler = new Hono()
  .get(
    '/shuttle_runs',
    sValidator(
      'query',
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_runs/:shuttle_run_id',
    sValidator('param', v.object({ shuttle_run_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
