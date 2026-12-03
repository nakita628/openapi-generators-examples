import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReportDefinitionSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/Reports',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Reports',
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', ReportDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
