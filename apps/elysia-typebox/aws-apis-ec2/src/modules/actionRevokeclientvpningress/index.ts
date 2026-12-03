import { Elysia, t } from 'elysia'
import { ActionRevokeclientvpningressModel } from './model'

export const actionRevokeclientvpningress = new Elysia()
  .get('/#Action=RevokeClientVpnIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokeclientvpningressModel.GET_RevokeClientVpnIngressQuery,
    headers: ActionRevokeclientvpningressModel.GET_RevokeClientVpnIngressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Removes an ingress authorization rule from a Client VPN endpoint. ',
      operationId: 'GET_RevokeClientVpnIngress',
    },
  })
  .post('/#Action=RevokeClientVpnIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokeclientvpningressModel.POST_RevokeClientVpnIngressQuery,
    headers: ActionRevokeclientvpningressModel.POST_RevokeClientVpnIngressHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Removes an ingress authorization rule from a Client VPN endpoint. ',
      operationId: 'POST_RevokeClientVpnIngress',
    },
  })
