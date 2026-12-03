import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntercomVersionSchema } from '../components'

export const downloadHandler = new Hono()
  .get(
    '/download/reporting_data/:job_identifier',
    sValidator('param', z.object({ job_identifier: z.string() })),
    sValidator(
      'header',
      z.object({
        'intercom-version': IntercomVersionSchema.exactOptional(),
        accept: z
          .literal('application/octet-stream')
          .meta({ examples: ['application/octet-stream'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/download/content/data/:job_identifier',
    sValidator('param', z.object({ job_identifier: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
