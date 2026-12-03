import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OrganisationIdSchema, UUIDSchema } from '../components'

export const organisationsHandler = new Hono()
  .get('/organisations', (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/view/:organisationId',
    sValidator('param', type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
