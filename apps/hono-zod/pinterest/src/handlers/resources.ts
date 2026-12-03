import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PublicTargetingTypeSchema, ReportTypeSchema } from '../components'

export const resourcesHandler = new Hono()
  .get('/resources/ad_account_countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/delivery_metrics',
    sValidator('query', z.object({ report_type: ReportTypeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/resources/lead_form_questions', (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/metrics_ready_state',
    sValidator('query', z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/interests/:interest_id',
    sValidator('param', z.object({ interest_id: z.string().regex(/^\d+$/).max(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/:targeting_type',
    sValidator('param', z.object({ targeting_type: PublicTargetingTypeSchema })),
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        client_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        oauth_signature: z.string().exactOptional(),
        timestamp: z.string().regex(/\d+/).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
