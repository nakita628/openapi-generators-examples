import { Elysia, t } from 'elysia'
import { ActionSetipaddresstypeModel } from './model'

export const actionSetipaddresstype = new Elysia()
  .get('/#Action=SetIpAddressType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetipaddresstypeModel.GET_SetIpAddressTypeQuery,
    headers: ActionSetipaddresstypeModel.GET_SetIpAddressTypeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Sets the type of IP addresses used by the subnets of the specified load balancer.',
      operationId: 'GET_SetIpAddressType',
    },
  })
  .post('/#Action=SetIpAddressType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetipaddresstypeModel.POST_SetIpAddressTypeQuery,
    headers: ActionSetipaddresstypeModel.POST_SetIpAddressTypeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Sets the type of IP addresses used by the subnets of the specified load balancer.',
      operationId: 'POST_SetIpAddressType',
    },
  })
