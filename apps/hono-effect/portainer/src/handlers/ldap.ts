import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LdapCheckPayloadSchema } from '../components'

export const ldapHandler = new Hono().post(
  '/ldap/check',
  sValidator('json', Schema.toStandardSchemaV1(LdapCheckPayloadSchema)),
  (c) => { throw new Error('Not implemented') },
)
