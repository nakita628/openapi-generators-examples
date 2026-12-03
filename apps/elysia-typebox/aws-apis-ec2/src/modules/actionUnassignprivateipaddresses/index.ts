import { Elysia, t } from 'elysia'
import { ActionUnassignprivateipaddressesModel } from './model'

export const actionUnassignprivateipaddresses = new Elysia()
  .get('/#Action=UnassignPrivateIpAddresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUnassignprivateipaddressesModel.GET_UnassignPrivateIpAddressesQuery,
    headers: ActionUnassignprivateipaddressesModel.GET_UnassignPrivateIpAddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Unassigns one or more secondary private IP addresses, or IPv4 Prefix Delegation prefixes from a network interface.',
      operationId: 'GET_UnassignPrivateIpAddresses',
    },
  })
  .post('/#Action=UnassignPrivateIpAddresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUnassignprivateipaddressesModel.POST_UnassignPrivateIpAddressesQuery,
    headers: ActionUnassignprivateipaddressesModel.POST_UnassignPrivateIpAddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Unassigns one or more secondary private IP addresses, or IPv4 Prefix Delegation prefixes from a network interface.',
      operationId: 'POST_UnassignPrivateIpAddresses',
    },
  })
