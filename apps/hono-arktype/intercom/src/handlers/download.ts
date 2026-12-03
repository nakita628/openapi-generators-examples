import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IntercomVersionSchema } from '../components'

export const downloadHandler = new Hono()
  .get(
    '/download/reporting_data/:job_identifier',
    sValidator('param', type({ job_identifier: 'string' })),
    sValidator(
      'header',
      type({ 'intercom-version?': IntercomVersionSchema, accept: "'application/octet-stream'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/download/content/data/:job_identifier',
    sValidator('param', type({ job_identifier: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
