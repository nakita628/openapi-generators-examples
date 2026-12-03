import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetransitgatewaymulticastdomainsModel } from './model'

export const actionDescribetransitgatewaymulticastdomains = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTransitGatewayMulticastDomains', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewaymulticastdomainsModel.GET_DescribeTransitGatewayMulticastDomainsQuery,
    headers:
      ActionDescribetransitgatewaymulticastdomainsModel.GET_DescribeTransitGatewayMulticastDomainsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more transit gateway multicast domains.',
      operationId: 'GET_DescribeTransitGatewayMulticastDomains',
    },
  })
  .post('/#Action=DescribeTransitGatewayMulticastDomains', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetransitgatewaymulticastdomainsModel.POST_DescribeTransitGatewayMulticastDomainsQuery,
    headers:
      ActionDescribetransitgatewaymulticastdomainsModel.POST_DescribeTransitGatewayMulticastDomainsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more transit gateway multicast domains.',
      operationId: 'POST_DescribeTransitGatewayMulticastDomains',
    },
  })
