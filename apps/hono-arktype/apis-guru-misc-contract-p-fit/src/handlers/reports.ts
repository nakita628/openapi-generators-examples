import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReportModelFullGenerateSchema, ReportModelPostSchema } from '../components'

export const reportsHandler = new Hono()
  .get('/reports', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/reports',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', ReportModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports/generate', sValidator('json', ReportModelFullGenerateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_id',
    sValidator('param', type({ report_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/reports/:report_id', sValidator('param', type({ report_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/reports/:report_id',
    sValidator('param', type({ report_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', ReportModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/:report_id/generate',
    sValidator('param', type({ report_id: 'string' })),
    sValidator(
      'query',
      type({
        delivery_method: "'download' | 'email'",
        'email?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
