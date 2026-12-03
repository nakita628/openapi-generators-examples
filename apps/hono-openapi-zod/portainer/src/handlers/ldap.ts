import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { LdapCheckPayloadSchema } from '../components'

export const ldapHandler = new Hono().post(
  '/ldap/check',
  describeRoute({
    description: 'Test LDAP connectivity using LDAP details\n**Access policy**: administrator',
    operationId: 'LDAPCheck',
    responses: {
      '204': { description: 'Success' },
      '400': { description: 'Invalid request' },
      '500': { description: 'Server error' },
    },
    security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    summary: 'Test LDAP connectivity',
    tags: ['ldap'],
  }),
  validator('json', LdapCheckPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
