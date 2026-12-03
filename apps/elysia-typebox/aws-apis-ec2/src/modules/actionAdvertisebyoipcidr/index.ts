import { Elysia, t } from 'elysia'
import { ActionAdvertisebyoipcidrModel } from './model'

export const actionAdvertisebyoipcidr = new Elysia()
  .get('/#Action=AdvertiseByoipCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAdvertisebyoipcidrModel.GET_AdvertiseByoipCidrQuery,
    headers: ActionAdvertisebyoipcidrModel.GET_AdvertiseByoipCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Advertises an IPv4 or IPv6 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP).</p> <p>You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>We recommend that you stop advertising the BYOIP CIDR from other locations when you advertise it from Amazon Web Services. To minimize down time, you can configure your Amazon Web Services resources to use an address from a BYOIP CIDR before it is advertised, and then simultaneously stop advertising it from the current location and start advertising it through Amazon Web Services.</p> <p>It can take a few minutes before traffic to the specified addresses starts routing to Amazon Web Services because of BGP propagation delays.</p> <p>To stop advertising the BYOIP CIDR, use <a>WithdrawByoipCidr</a>.</p>',
      operationId: 'GET_AdvertiseByoipCidr',
    },
  })
  .post('/#Action=AdvertiseByoipCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAdvertisebyoipcidrModel.POST_AdvertiseByoipCidrQuery,
    headers: ActionAdvertisebyoipcidrModel.POST_AdvertiseByoipCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Advertises an IPv4 or IPv6 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP).</p> <p>You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>We recommend that you stop advertising the BYOIP CIDR from other locations when you advertise it from Amazon Web Services. To minimize down time, you can configure your Amazon Web Services resources to use an address from a BYOIP CIDR before it is advertised, and then simultaneously stop advertising it from the current location and start advertising it through Amazon Web Services.</p> <p>It can take a few minutes before traffic to the specified addresses starts routing to Amazon Web Services because of BGP propagation delays.</p> <p>To stop advertising the BYOIP CIDR, use <a>WithdrawByoipCidr</a>.</p>',
      operationId: 'POST_AdvertiseByoipCidr',
    },
  })
