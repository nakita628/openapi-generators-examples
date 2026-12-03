import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LdapCheckPayloadSchema } from '../components'

export const ldapHandler = new Hono().post(
  '/ldap/check',
  tbValidator('json', LdapCheckPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
