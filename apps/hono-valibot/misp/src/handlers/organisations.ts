import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OrganisationIdSchema, UUIDSchema } from '../components'

export const organisationsHandler = new Hono()
  .get('/organisations', (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/view/:organisationId',
    sValidator('param', v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
