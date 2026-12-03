import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IntercomVersionSchema } from '../components'

export const downloadHandler = new Hono()
  .get(
    '/download/reporting_data/:job_identifier',
    tbValidator('param', Type.Object({ job_identifier: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'intercom-version': Type.Optional(IntercomVersionSchema),
        accept: Type.Literal('application/octet-stream', {
          examples: ['application/octet-stream'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/download/content/data/:job_identifier',
    tbValidator('param', Type.Object({ job_identifier: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
