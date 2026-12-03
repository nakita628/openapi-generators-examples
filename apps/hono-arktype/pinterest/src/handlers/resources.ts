import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PublicTargetingTypeSchema, ReportTypeSchema } from '../components'

export const resourcesHandler = new Hono()
  .get('/resources/ad_account_countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/delivery_metrics',
    sValidator('query', type({ 'report_type?': ReportTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/resources/lead_form_questions', (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/metrics_ready_state',
    sValidator('query', type({ date: type('string').and(/^\d{4}-\d{2}-\d{2}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/interests/:interest_id',
    sValidator(
      'param',
      type({
        interest_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/:targeting_type',
    sValidator('param', type({ targeting_type: PublicTargetingTypeSchema })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'client_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'oauth_signature?': 'string',
        'timestamp?': type('string').and(/\d+/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
