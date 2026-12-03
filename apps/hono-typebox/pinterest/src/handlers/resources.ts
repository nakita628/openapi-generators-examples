import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PublicTargetingTypeSchema, ReportTypeSchema } from '../components'

export const resourcesHandler = new Hono()
  .get('/resources/ad_account_countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/delivery_metrics',
    tbValidator('query', Type.Object({ report_type: Type.Optional(ReportTypeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/resources/lead_form_questions', (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/metrics_ready_state',
    tbValidator('query', Type.Object({ date: Type.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/interests/:interest_id',
    tbValidator(
      'param',
      Type.Object({ interest_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/:targeting_type',
    tbValidator('param', Type.Object({ targeting_type: PublicTargetingTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        client_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        oauth_signature: Type.Optional(Type.String()),
        timestamp: Type.Optional(Type.String({ pattern: '\\d+' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
