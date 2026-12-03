import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OrganisationIdSchema, UUIDSchema } from '../components'

export const organisationsHandler = new Hono()
  .get('/organisations', (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/view/:organisationId',
    tbValidator(
      'param',
      Type.Object({ organisationId: Type.Union([OrganisationIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
