import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PublicTargetingTypeSchema, ReportTypeSchema } from '../components'

export const resourcesHandler = new Hono()
  .get('/resources/ad_account_countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/delivery_metrics',
    sValidator('query', v.partial(v.object({ report_type: ReportTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/resources/lead_form_questions', (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/metrics_ready_state',
    sValidator('query', v.object({ date: v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/interests/:interest_id',
    sValidator(
      'param',
      v.object({ interest_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/:targeting_type',
    sValidator('param', v.object({ targeting_type: PublicTargetingTypeSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
          client_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
          oauth_signature: v.string(),
          timestamp: v.pipe(v.string(), v.regex(/\d+/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
