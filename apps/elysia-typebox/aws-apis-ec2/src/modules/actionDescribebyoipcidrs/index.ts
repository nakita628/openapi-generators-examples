import { Elysia, t } from 'elysia'
import { ActionDescribebyoipcidrsModel } from './model'

export const actionDescribebyoipcidrs = new Elysia()
  .get('/#Action=DescribeByoipCidrs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribebyoipcidrsModel.GET_DescribeByoipCidrsQuery,
    headers: ActionDescribebyoipcidrsModel.GET_DescribeByoipCidrsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the IP address ranges that were specified in calls to <a>ProvisionByoipCidr</a>.</p> <p>To describe the address pools that were created when you provisioned the address ranges, use <a>DescribePublicIpv4Pools</a> or <a>DescribeIpv6Pools</a>.</p>',
      operationId: 'GET_DescribeByoipCidrs',
    },
  })
  .post('/#Action=DescribeByoipCidrs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribebyoipcidrsModel.POST_DescribeByoipCidrsQuery,
    headers: ActionDescribebyoipcidrsModel.POST_DescribeByoipCidrsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the IP address ranges that were specified in calls to <a>ProvisionByoipCidr</a>.</p> <p>To describe the address pools that were created when you provisioned the address ranges, use <a>DescribePublicIpv4Pools</a> or <a>DescribeIpv6Pools</a>.</p>',
      operationId: 'POST_DescribeByoipCidrs',
    },
  })
