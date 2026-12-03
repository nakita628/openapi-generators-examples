import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ShuttleSystemCreateRequestSchema, ShuttleSystemUpdateRequestSchema } from '../components'

export const shuttleSystemsHandler = new Hono()
  .get(
    '/shuttle_systems',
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
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_systems',
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    sValidator('json', ShuttleSystemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_systems/:shuttle_system_id',
    sValidator('param', v.object({ shuttle_system_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_systems/:shuttle_system_id',
    sValidator('param', v.object({ shuttle_system_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    sValidator('json', ShuttleSystemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_systems/:shuttle_system_id',
    sValidator('param', v.object({ shuttle_system_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_systems/:shuttle_system_id/issue_registration_token',
    sValidator('param', v.object({ shuttle_system_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
