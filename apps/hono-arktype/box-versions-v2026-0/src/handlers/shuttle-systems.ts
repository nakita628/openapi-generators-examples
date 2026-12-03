import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ShuttleSystemCreateRequestSchema, ShuttleSystemUpdateRequestSchema } from '../components'

export const shuttleSystemsHandler = new Hono()
  .get(
    '/shuttle_systems',
    sValidator(
      'query',
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_systems',
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    sValidator('json', ShuttleSystemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shuttle_systems/:shuttle_system_id',
    sValidator('param', type({ shuttle_system_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shuttle_systems/:shuttle_system_id',
    sValidator('param', type({ shuttle_system_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    sValidator('json', ShuttleSystemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shuttle_systems/:shuttle_system_id',
    sValidator('param', type({ shuttle_system_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shuttle_systems/:shuttle_system_id/issue_registration_token',
    sValidator('param', type({ shuttle_system_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
