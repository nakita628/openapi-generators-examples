import { Elysia, t } from 'elysia'
import { TestLdapConnectionRepresentationSchema } from '../../components/schemas'
import { TestldapconnectionModel } from './model'

export const testldapconnection = new Elysia()
  .model({ TestLdapConnectionRepresentation: TestLdapConnectionRepresentationSchema })
  .post('/:realm/testLDAPConnection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TestldapconnectionModel.postByRealmTestLDAPConnectionParams,
    body: 'TestLdapConnectionRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Test LDAP connection',
      operationId: 'postByRealmTestLDAPConnection',
    },
  })
