import { Elysia, t } from 'elysia'
import {
  LdapCheckPayloadSchema,
  PortainerLDAPGroupSearchSettingsSchema,
  PortainerLDAPSearchSettingsSchema,
  PortainerLDAPSettingsSchema,
  PortainerTLSConfigurationSchema,
} from '../../components/schemas'
import { LdapModel } from './model'

export const ldap = new Elysia()
  .model({
    LdapCheckPayload: LdapCheckPayloadSchema,
    PortainerLDAPGroupSearchSettings: PortainerLDAPGroupSearchSettingsSchema,
    PortainerLDAPSearchSettings: PortainerLDAPSearchSettingsSchema,
    PortainerLDAPSettings: PortainerLDAPSettingsSchema,
    PortainerTLSConfiguration: PortainerTLSConfigurationSchema,
  })
  .post('/ldap/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LdapCheckPayload',
    response: { 204: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ldap'],
      summary: 'Test LDAP connectivity',
      description: 'Test LDAP connectivity using LDAP details\n**Access policy**: administrator',
      operationId: 'LDAPCheck',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
