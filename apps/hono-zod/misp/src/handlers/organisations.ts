import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OrganisationIdSchema, UUIDSchema } from '../components'

export const organisationsHandler = new Hono()
  .get('/organisations', (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/view/:organisationId',
    sValidator('param', z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
