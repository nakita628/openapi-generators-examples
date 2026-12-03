import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IntercomVersionSchema } from '../components'

export const downloadHandler = new Hono()
  .get(
    '/download/reporting_data/:job_identifier',
    sValidator('param', v.object({ job_identifier: v.string() })),
    sValidator(
      'header',
      v.object({
        'intercom-version': v.optional(IntercomVersionSchema),
        accept: v.pipe(
          v.literal('application/octet-stream'),
          v.metadata({ examples: ['application/octet-stream'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/download/content/data/:job_identifier',
    sValidator('param', v.object({ job_identifier: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
