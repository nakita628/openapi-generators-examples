import { Elysia, t } from 'elysia'
import { ActionListdomainsModel } from './model'

export const actionListdomains = new Elysia()
  .get('/#Action=ListDomains', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionListdomainsModel.GET_ListDomainsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      description:
        ' The <code>ListDomains</code> operation lists all domains associated with the Access Key ID. It returns domain names up to the limit set by <a href="#MaxNumberOfDomains">MaxNumberOfDomains</a>. A <a href="#NextToken">NextToken</a> is returned if there are more than <code>MaxNumberOfDomains</code> domains. Calling <code>ListDomains</code> successive times with the <code>NextToken</code> provided by the operation returns up to <code>MaxNumberOfDomains</code> more domain names with each successive operation call. ',
      operationId: 'GET_ListDomains',
    },
  })
  .post('/#Action=ListDomains', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionListdomainsModel.POST_ListDomainsQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      description:
        ' The <code>ListDomains</code> operation lists all domains associated with the Access Key ID. It returns domain names up to the limit set by <a href="#MaxNumberOfDomains">MaxNumberOfDomains</a>. A <a href="#NextToken">NextToken</a> is returned if there are more than <code>MaxNumberOfDomains</code> domains. Calling <code>ListDomains</code> successive times with the <code>NextToken</code> provided by the operation returns up to <code>MaxNumberOfDomains</code> more domain names with each successive operation call. ',
      operationId: 'POST_ListDomains',
    },
  })
