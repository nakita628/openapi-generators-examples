import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReportDefinitionSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/Reports',
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Reports',
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', ReportDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
