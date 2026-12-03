import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { LdapCheckPayloadSchema } from '../components'

export const ldapHandler = new Hono().post(
  '/ldap/check',
  sValidator('json', LdapCheckPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
