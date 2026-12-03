import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const docgenJobsHandler = new Hono()
  .get(
    '/docgen_jobs/:job_id',
    sValidator('param', v.object({ job_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_jobs',
    sValidator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
