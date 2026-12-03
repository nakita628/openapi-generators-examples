import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReportDefinitionSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/Reports',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Reports',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', ReportDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
