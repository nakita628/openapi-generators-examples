import { Elysia, t } from 'elysia'
import { ActionListdomainnamesModel } from './model'

export const actionListdomainnames = new Elysia()
  .get('/#Action=ListDomainNames', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListdomainnamesModel.GET_ListDomainNamesQuery,
    headers: ActionListdomainnamesModel.GET_ListDomainNamesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Lists all search domains owned by an account.',
      operationId: 'GET_ListDomainNames',
    },
  })
  .post('/#Action=ListDomainNames', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListdomainnamesModel.POST_ListDomainNamesQuery,
    headers: ActionListdomainnamesModel.POST_ListDomainNamesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Lists all search domains owned by an account.',
      operationId: 'POST_ListDomainNames',
    },
  })
