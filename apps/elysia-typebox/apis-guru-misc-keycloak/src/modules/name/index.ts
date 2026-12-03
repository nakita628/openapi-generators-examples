import { Elysia } from 'elysia'
import { NameModel } from './model'

export const name = new Elysia().get('/:realm/name', ({ params }) => { throw new Error('Not implemented') }, {
  params: NameModel.getByRealmNameParams,
  response: { '2XX': NameModel.getByRealmNameResponse2XX },
  detail: {
    tags: ['User Storage Provider'],
    summary:
      'Need this for admin console to display simple name of provider when displaying client detail   KEYCLOAK-4328',
    operationId: 'getByRealmName',
  },
})
