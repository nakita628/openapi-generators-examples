import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrganizationUpdateInputSchema } from '../components'

export const organizationsHandler = new Hono()
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .put(
    '/organizations',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
