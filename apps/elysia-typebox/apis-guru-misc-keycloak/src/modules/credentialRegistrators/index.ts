import { Elysia } from 'elysia'
import { CredentialRegistratorsModel } from './model'

export const credentialRegistrators = new Elysia().get(
  '/:realm/credential-registrators',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: CredentialRegistratorsModel.getByRealmCredentialRegistratorsParams,
    response: { '2XX': CredentialRegistratorsModel.getByRealmCredentialRegistratorsResponse2XX },
    detail: { tags: ['Realms Admin'], operationId: 'getByRealmCredentialRegistrators' },
  },
)
