import { Hono } from 'hono'
import { postLdapCheckHandler } from '../routes'

export const ldapHandler = new Hono().post(
  '/ldap/check',
  postLdapCheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
