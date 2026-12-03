import { Elysia, t } from 'elysia'
import { ActionAuthorizeclientvpningressModel } from './model'

export const actionAuthorizeclientvpningress = new Elysia()
  .get('/#Action=AuthorizeClientVpnIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizeclientvpningressModel.GET_AuthorizeClientVpnIngressQuery,
    headers: ActionAuthorizeclientvpningressModel.GET_AuthorizeClientVpnIngressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as firewall rules that grant access to networks. You must configure ingress authorization rules to enable clients to access resources in Amazon Web Services or on-premises networks.',
      operationId: 'GET_AuthorizeClientVpnIngress',
    },
  })
  .post('/#Action=AuthorizeClientVpnIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizeclientvpningressModel.POST_AuthorizeClientVpnIngressQuery,
    headers: ActionAuthorizeclientvpningressModel.POST_AuthorizeClientVpnIngressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Adds an ingress authorization rule to a Client VPN endpoint. Ingress authorization rules act as firewall rules that grant access to networks. You must configure ingress authorization rules to enable clients to access resources in Amazon Web Services or on-premises networks.',
      operationId: 'POST_AuthorizeClientVpnIngress',
    },
  })
