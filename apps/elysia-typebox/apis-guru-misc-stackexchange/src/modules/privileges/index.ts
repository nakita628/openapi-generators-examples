import { Elysia, t } from 'elysia'
import { PrivilegesModel } from './model'

export const privileges = new Elysia().get('/privileges', ({ query }) => { throw new Error('Not implemented') }, {
  query: PrivilegesModel.getPrivilegesQuery,
  response: {
    200: t.Void(),
    400: t.Void(),
    401: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    406: t.Void(),
    500: t.Void(),
    502: t.Void(),
    503: t.Void(),
  },
  detail: {
    tags: [],
    description:
      'Returns the earnable privileges on a site.\n \nPrivileges define abilities a user can earn (via reputation) on any Stack Exchange site.\n \nWhile fairly stable, over time they do change. New ones are introduced with new features, and the reputation requirements change as a site matures.\n \nThis method returns a list of privileges.\n',
    operationId: 'getPrivileges',
  },
})
