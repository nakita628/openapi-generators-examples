import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserOrganizationCreateRequestBodySchema } from '../components'

export const organizationsHandler = new Hono()
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .post(
    '/organizations',
    sValidator('json', Schema.toStandardSchemaV1(UserOrganizationCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
