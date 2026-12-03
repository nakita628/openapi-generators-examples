import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrganisationIdSchema, UUIDSchema } from '../components'

export const organisationsHandler = new Hono()
  .get('/organisations', (c) => { throw new Error('Not implemented') })
  .get(
    '/organisations/view/:organisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
