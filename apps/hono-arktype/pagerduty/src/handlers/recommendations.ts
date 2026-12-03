import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RecommendedRuleDecisionSchema } from '../components'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/event_orchestrations/rules',
    sValidator(
      'query',
      type({
        'service_id?': 'string',
        'service_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'actions[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'suppress' | 'severity' | 'priority'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'cursor?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recommendations/event_orchestrations/services/:service_id/rules/:recommendation_id/dismiss',
    sValidator('param', type({ service_id: 'string', recommendation_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator('json', RecommendedRuleDecisionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recommendations/event_orchestrations/services/:service_id/rules/:recommendation_id/accept',
    sValidator('param', type({ service_id: 'string', recommendation_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/event_orchestrations/services/:service_id/accepted_rules/:rule_id',
    sValidator('param', type({ service_id: 'string', rule_id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
