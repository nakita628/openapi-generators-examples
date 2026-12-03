import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const aiSessionsHandler = new Hono()
  .get(
    '/ai_sessions',
    sValidator(
      'query',
      type({
        source: "'api'",
        'marker?': 'string',
        'sort?': "'created_at' | 'updated_at' | 'name'",
        'direction?': "'asc' | 'desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'client_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai_sessions/:ai_session_id',
    sValidator('param', type({ ai_session_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
